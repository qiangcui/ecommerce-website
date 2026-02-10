import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Users, DollarSign, 
  LogOut, Plus, Edit2, Trash2, Search, TrendingUp, Package,
  ChevronDown, Save, X
} from 'lucide-react';
import { Product } from '../types';

const DEFAULT_IMAGE = 'https://picsum.photos/400/300?random=shop';

interface Order {
  id: string;
  dbId: number;
  customer: string;
  date: string;
  amount: number;
  status: string;
  items: number;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  joinDate: string;
  orders: number;
  spent: number;
  status: string;
}

function mapOrderRow(row: { id: number; order_number: string; customer_name: string | null; customer_email: string; created_at: string; total: number; status: string; line_items?: unknown }): Order {
  const items = Array.isArray(row.line_items) ? row.line_items : [];
  return {
    id: row.order_number,
    dbId: row.id,
    customer: row.customer_name || row.customer_email || '—',
    date: new Date(row.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    amount: (row.total || 0) / 100,
    status: (row.status || 'pending').charAt(0).toUpperCase() + (row.status || '').slice(1),
    items: items.length || 1,
  };
}

function mapCustomerRow(row: { email: string; name: string; order_count: number; total_spent: number; first_order_at: string }, index: number): Customer {
  const status = row.order_count >= 10 ? 'VIP' : row.order_count >= 2 ? 'Active' : 'New';
  return {
    id: index + 1,
    name: row.name,
    email: row.email,
    joinDate: new Date(row.first_order_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    orders: row.order_count,
    spent: row.total_spent,
    status,
  };
}

const MerchantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [inventory, setInventory] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(['Uncategorized', 'Skis', 'Boots', 'Poles', 'Apparel', 'Accessories']);
  const [stats, setStats] = useState<{ count: number; revenue: number }>({ count: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const opts = { credentials: 'include' as const };
      const [ordersRes, statsRes, customersRes, itemsRes, categoriesRes] = await Promise.all([
        fetch('/api/dashboard/ecommerce/orders?limit=100', opts),
        fetch('/api/dashboard/ecommerce/stats', opts),
        fetch('/api/dashboard/ecommerce/customers?limit=100', opts),
        fetch('/api/dashboard/clover/items?limit=100', opts),
        fetch('/api/dashboard/product-categories', opts),
      ]);
      if (!ordersRes.ok) throw new Error('Failed to load orders');
      if (!statsRes.ok) throw new Error('Failed to load stats');
      const ordersData = await ordersRes.json();
      const statsData = await statsRes.json();
      setOrders((ordersData.orders || []).map(mapOrderRow));
      setStats({ count: statsData.count ?? 0, revenue: statsData.revenue ?? 0 });
      if (customersRes.ok) {
        const custData = await customersRes.json();
        setCustomers((custData.customers || []).map(mapCustomerRow));
      } else {
        setCustomers([]);
      }
      if (itemsRes.ok) {
        const itemsData = await itemsRes.json();
        const elements = itemsData.items || [];
        setInventory(elements.map((i: { id?: string; name?: string; price?: number; category?: string; image?: string | null; description?: string | null; clover_id?: string | null }, idx: number) => ({
          id: parseInt(String(i.id), 10) || idx + 1,
          name: i.name || 'Product',
          category: i.category || 'Uncategorized',
          price: ((i.price ?? 0) / 100),
          image: i.image || DEFAULT_IMAGE,
          description: i.description || '',
          rating: 0,
          reviews: 0,
          cloverId: i.clover_id ?? i.id,
        })));
      } else {
        setInventory([]);
      }
      if (categoriesRes.ok) {
        const catData = await categoriesRes.json();
        const names = (catData.categories || []).map((c: { name?: string }) => c.name).filter(Boolean);
        if (names.length > 0) setCategories(names);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- Editing State ---
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // --- Handlers ---

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Product Handlers (Clover)
  const handleAddProduct = () => {
    const newId = Math.max(...inventory.map(p => p.id), 0) + 1;
    const newProduct: Product = {
      id: newId,
      name: `New Product ${newId}`,
      category: "Accessories",
      price: 49.99,
      image: `https://picsum.photos/400/300?random=${newId + 100}`,
      description: "Description for new product.",
      rating: 0,
      reviews: 0
    };
    setInventory([newProduct, ...inventory]);
    setEditingProduct(newProduct);
  };

  const handleDeleteProduct = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    const item = inventory.find(p => p.id === id) as Product & { cloverId?: string };
    const cloverId = item?.cloverId ?? String(id);
    try {
      const res = await fetch(`/api/dashboard/clover/items/${cloverId}`, { method: 'DELETE', credentials: 'include' });
      if (res.ok) {
        setInventory(inventory.filter(p => p.id !== id));
      } else {
        alert('Failed to delete product');
      }
    } catch {
      alert('Failed to delete product');
    }
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const ep = editingProduct as Product & { cloverId?: string };
    const isNew = !ep.cloverId;
    const body = {
      name: editingProduct.name,
      price: Math.round(editingProduct.price * 100),
      category: editingProduct.category,
      description: editingProduct.description,
    };
    try {
      let res: Response;
      if (isNew) {
        res = await fetch('/api/dashboard/clover/items', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(body),
        });
      } else {
        res = await fetch(`/api/dashboard/clover/items/${ep.cloverId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(body),
        });
      }
      if (res.ok) {
        if (isNew) {
          // Refresh inventory to get the new item with its Clover id
          await fetchData();
        } else {
          setInventory(inventory.map(p => p.id === editingProduct.id ? editingProduct : p));
        }
        setEditingProduct(null);
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.error || 'Failed to update product');
      }
    } catch {
      alert('Failed to update product');
    }
  };

  // Order Handlers
  const handleDeleteOrder = (id: string) => {
    alert('Order deletion is not supported. Contact support if needed.');
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    const order = orders.find(o => o.id === id);
    if (!order) return;
    try {
      const res = await fetch(`/api/dashboard/ecommerce/orders/${order.dbId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus.toLowerCase() }),
      });
      if (res.ok) {
        setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
      } else {
        alert('Failed to update status');
      }
    } catch {
      alert('Failed to update status');
    }
  };

  const handleUpdateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    setOrders(orders.map(o => o.id === editingOrder.id ? editingOrder : o));
    setEditingOrder(null);
  };

  // Customer Handlers (read-only - derived from orders)
  const handleDeleteCustomer = () => {
    alert('Customers are derived from orders and cannot be deleted.');
  };

  const handleAddCustomer = () => {
    alert('Customers are added automatically when they place orders.');
  };

  const handleUpdateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Customer details are derived from orders.');
    setEditingCustomer(null);
  };


  if (!user || (user.role !== 'merchant' && user.role !== 'admin')) {
    return <div className="p-8 text-center">Access Denied</div>;
  }

  const totalRevenue = (stats.revenue || 0) / 100;
  const activeOrdersCount = orders.filter(o => ['Pending', 'Processing'].includes(o.status)).length;

  const statsDisplay = [
    { title: "Total Revenue", value: `$${totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`, trend: "", icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { title: "Active Orders", value: activeOrdersCount.toString(), trend: "", icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Total Customers", value: customers.length.toString(), trend: "", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
    { title: "Products", value: inventory.length.toString(), trend: "", icon: Package, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center">
        <p className="text-slate-500 font-medium">Loading dashboard…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-50 min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 font-medium">{error}</p>
        <button onClick={fetchData} className="px-4 py-2 bg-primary text-white rounded-lg font-bold hover:bg-slate-800">Retry</button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen relative">
      {/* Top Navigation */}
      <nav className="bg-primary text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-white/10 p-2 rounded-lg">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold font-display text-lg tracking-wide">Merchant Portal</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white">{user.name}</p>
                <p className="text-xs text-slate-400">Administrator</p>
              </div>
              <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-300 hover:text-white" title="Logout">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
              <nav className="flex flex-col p-2 space-y-1">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <TrendingUp className="h-4 w-4" /> Overview
                </button>
                <button 
                  onClick={() => setActiveTab('products')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'products' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Package className="h-4 w-4" /> Products
                </button>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'orders' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <ShoppingBag className="h-4 w-4" /> Orders
                </button>
                <button 
                  onClick={() => setActiveTab('customers')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'customers' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Users className="h-4 w-4" /> Customers
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-4 space-y-8">
            
            {activeTab === 'overview' && (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {statsDisplay.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                          <stat.icon className="h-6 w-6" />
                        </div>
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">{stat.trend}</span>
                      </div>
                      <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider">{stat.title}</h3>
                      <p className="text-2xl font-black text-slate-800 mt-1">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Orders Table */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-800">Recent Orders</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-sm font-bold text-primary hover:underline">View All</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold">
                        <tr>
                          <th className="px-6 py-4">Order ID</th>
                          <th className="px-6 py-4">Customer</th>
                          <th className="px-6 py-4">Date</th>
                          <th className="px-6 py-4">Amount</th>
                          <th className="px-6 py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-bold text-primary">{order.id}</td>
                            <td className="px-6 py-4 text-slate-700">{order.customer}</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">{order.date}</td>
                            <td className="px-6 py-4 font-bold text-slate-800">${order.amount.toFixed(2)}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                                ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                                  order.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 
                                  order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' : 
                                  order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                  'bg-red-100 text-red-700'}`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'products' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <h3 className="font-bold text-lg text-slate-800">Product Inventory</h3>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-primary focus:border-primary outline-none w-full" />
                    </div>
                    <button 
                      onClick={handleAddProduct}
                      className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors"
                    >
                      <Plus className="h-4 w-4" /> Add Product
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold">
                      <tr>
                        <th className="px-6 py-4">Product Name</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Stock</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {inventory.map((product) => (
                        <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded bg-slate-100 overflow-hidden">
                                <img src={product.image} alt="" className="w-full h-full object-cover" />
                              </div>
                              <span className="font-bold text-slate-800">{product.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-500 text-sm">{product.category}</td>
                          <td className="px-6 py-4 font-bold text-slate-800">${product.price.toFixed(2)}</td>
                          <td className="px-6 py-4 text-sm text-green-600 font-medium">In Stock</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button 
                                onClick={() => setEditingProduct(product)}
                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" 
                                title="Edit"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteProduct(product.id)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
               <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                     <h3 className="font-bold text-lg text-slate-800">Order Management</h3>
                     <div className="flex gap-3">
                        <div className="relative">
                           <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                           <input type="text" placeholder="Search orders..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-primary focus:border-primary outline-none" />
                        </div>
                     </div>
                  </div>
                  <div className="overflow-x-auto">
                     <table className="w-full text-left">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold">
                           <tr>
                              <th className="px-6 py-4">Order ID</th>
                              <th className="px-6 py-4">Customer</th>
                              <th className="px-6 py-4">Date</th>
                              <th className="px-6 py-4">Total</th>
                              <th className="px-6 py-4">Status</th>
                              <th className="px-6 py-4 text-right">Actions</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                           {orders.map((order) => (
                              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                 <td className="px-6 py-4 font-bold text-primary">{order.id}</td>
                                 <td className="px-6 py-4">
                                    <div className="font-medium text-slate-800">{order.customer}</div>
                                    <div className="text-xs text-slate-500">{order.items} items</div>
                                 </td>
                                 <td className="px-6 py-4 text-slate-500 text-sm">{order.date}</td>
                                 <td className="px-6 py-4 font-bold text-slate-800">${order.amount.toFixed(2)}</td>
                                 <td className="px-6 py-4">
                                    <div className="relative group">
                                      <select 
                                        value={order.status} 
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        className={`appearance-none pl-3 pr-8 py-1 rounded-full text-xs font-bold uppercase tracking-wide cursor-pointer outline-none border-none
                                          ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                                            order.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 
                                            order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' : 
                                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                            'bg-red-100 text-red-700'}`}
                                      >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                      </select>
                                      <ChevronDown className="absolute right-2 top-1.5 h-3 w-3 pointer-events-none opacity-50" />
                                    </div>
                                 </td>
                                 <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button 
                                          onClick={() => setEditingOrder(order)}
                                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                          title="Edit Order"
                                        >
                                          <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button 
                                          onClick={() => handleDeleteOrder(order.id)}
                                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                          title="Delete Order"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
               </div>
            )}

            {activeTab === 'customers' && (
               <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                     <h3 className="font-bold text-lg text-slate-800">Customer Database</h3>
                     <div className="flex gap-3">
                        <button 
                          onClick={handleAddCustomer}
                          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors"
                        >
                           <Plus className="h-4 w-4" /> Add Customer
                        </button>
                     </div>
                  </div>
                  <div className="overflow-x-auto">
                     <table className="w-full text-left">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold">
                           <tr>
                              <th className="px-6 py-4">Customer</th>
                              <th className="px-6 py-4">Joined</th>
                              <th className="px-6 py-4">Orders</th>
                              <th className="px-6 py-4">Total Spent</th>
                              <th className="px-6 py-4">Status</th>
                              <th className="px-6 py-4 text-right">Actions</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                           {customers.map((cust) => (
                              <tr key={cust.id} className="hover:bg-slate-50 transition-colors">
                                 <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                       <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xs">
                                          {cust.name.charAt(0)}
                                       </div>
                                       <div>
                                          <div className="font-bold text-slate-800">{cust.name}</div>
                                          <div className="text-xs text-slate-500">{cust.email}</div>
                                       </div>
                                    </div>
                                 </td>
                                 <td className="px-6 py-4 text-slate-500 text-sm">{cust.joinDate}</td>
                                 <td className="px-6 py-4 text-slate-700 font-medium">{cust.orders}</td>
                                 <td className="px-6 py-4 font-bold text-slate-800">${cust.spent.toFixed(2)}</td>
                                 <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase
                                       ${cust.status === 'VIP' ? 'bg-purple-100 text-purple-700' : 
                                         cust.status === 'Active' ? 'bg-green-100 text-green-700' : 
                                         cust.status === 'New' ? 'bg-blue-100 text-blue-700' :
                                         'bg-slate-100 text-slate-500'}`}>
                                       {cust.status}
                                    </span>
                                 </td>
                                 <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                       <button 
                                          onClick={() => setEditingCustomer(cust)}
                                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                       >
                                          <Edit2 className="h-4 w-4" />
                                       </button>
                                       <button 
                                          onClick={() => handleDeleteCustomer(cust.id)}
                                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                       >
                                          <Trash2 className="h-4 w-4" />
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
               </div>
            )}

          </div>
        </div>
      </div>

      {/* --- Modals --- */}
      
      {/* Product Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl transform transition-all animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-800 font-display">Edit Product</h3>
              <button onClick={() => setEditingProduct(null)} className="text-slate-400 hover:text-slate-600"><X className="h-6 w-6" /></button>
            </div>
            <form onSubmit={handleUpdateProduct} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Product Name</label>
                <input 
                  type="text" 
                  value={editingProduct.name} 
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Price ($)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={editingProduct.price} 
                      onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})} 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Category</label>
                    <select 
                       value={editingProduct.category}
                       onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                    >
                       {categories.map((c) => (
                         <option key={c} value={c}>{c}</option>
                       ))}
                    </select>
                 </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
                <textarea 
                  rows={3}
                  value={editingProduct.description} 
                  onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2">
                   <Save className="h-4 w-4" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Edit Modal */}
      {editingOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl transform transition-all animate-fade-in">
             <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-800 font-display">Edit Order</h3>
              <button onClick={() => setEditingOrder(null)} className="text-slate-400 hover:text-slate-600"><X className="h-6 w-6" /></button>
            </div>
            <form onSubmit={handleUpdateOrder} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Customer Name</label>
                <input 
                  type="text" 
                  value={editingOrder.customer} 
                  onChange={e => setEditingOrder({...editingOrder, customer: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Amount ($)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={editingOrder.amount} 
                      onChange={e => setEditingOrder({...editingOrder, amount: parseFloat(e.target.value)})} 
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Status</label>
                    <select 
                       value={editingOrder.status}
                       onChange={e => setEditingOrder({...editingOrder, status: e.target.value})}
                       className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                    >
                       <option>Pending</option>
                       <option>Processing</option>
                       <option>Shipped</option>
                       <option>Delivered</option>
                       <option>Cancelled</option>
                    </select>
                 </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingOrder(null)} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2">
                   <Save className="h-4 w-4" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Customer Edit Modal */}
      {editingCustomer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl transform transition-all animate-fade-in">
             <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-800 font-display">Edit Customer</h3>
              <button onClick={() => setEditingCustomer(null)} className="text-slate-400 hover:text-slate-600"><X className="h-6 w-6" /></button>
            </div>
            <form onSubmit={handleUpdateCustomer} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Customer Name</label>
                <input 
                  type="text" 
                  value={editingCustomer.name} 
                  onChange={e => setEditingCustomer({...editingCustomer, name: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={editingCustomer.email} 
                  onChange={e => setEditingCustomer({...editingCustomer, email: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Status</label>
                <select 
                   value={editingCustomer.status}
                   onChange={e => setEditingCustomer({...editingCustomer, status: e.target.value})}
                   className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-primary focus:border-primary outline-none"
                >
                   <option>Active</option>
                   <option>VIP</option>
                   <option>New</option>
                   <option>Inactive</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setEditingCustomer(null)} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2">
                   <Save className="h-4 w-4" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default MerchantDashboard;
