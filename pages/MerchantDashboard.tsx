import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Users, DollarSign, 
  LogOut, Plus, Edit2, Trash2, Search, TrendingUp, Package,
  ChevronDown, Save, X
} from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product } from '../types';

interface Order {
  id: string;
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

const MerchantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // --- State Management for Mock Data ---
  const [inventory, setInventory] = useState<Product[]>(PRODUCTS);
  
  const [orders, setOrders] = useState<Order[]>([
    { id: '#1001', customer: 'Alex Johnson', date: '2025-02-04', amount: 450.00, status: 'Pending', items: 3 },
    { id: '#1002', customer: 'Sarah Smith', date: '2025-02-03', amount: 120.50, status: 'Processing', items: 1 },
    { id: '#1003', customer: 'Mike Brown', date: '2025-02-02', amount: 89.99, status: 'Shipped', items: 2 },
    { id: '#1004', customer: 'Emily Davis', date: '2025-02-01', amount: 215.00, status: 'Delivered', items: 1 },
    { id: '#1005', customer: 'Chris Wilson', date: '2025-01-30', amount: 35.00, status: 'Delivered', items: 1 },
    { id: '#1006', customer: 'Jessica Taylor', date: '2025-01-28', amount: 560.00, status: 'Cancelled', items: 4 },
    { id: '#1007', customer: 'David Miller', date: '2025-01-28', amount: 12.99, status: 'Delivered', items: 1 },
  ]);

  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: 'Alex Johnson', email: 'alex@example.com', joinDate: 'Nov 15, 2024', orders: 5, spent: 1250.00, status: 'Active' },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', joinDate: 'Dec 01, 2024', orders: 2, spent: 340.50, status: 'Active' },
    { id: 3, name: 'Mike Brown', email: 'mike@example.com', joinDate: 'Jan 10, 2025', orders: 1, spent: 89.99, status: 'New' },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', joinDate: 'Sep 20, 2023', orders: 12, spent: 2400.00, status: 'VIP' },
    { id: 5, name: 'Jessica Taylor', email: 'jess@example.com', joinDate: 'Jan 05, 2025', orders: 1, spent: 560.00, status: 'Inactive' },
    { id: 6, name: 'David Miller', email: 'david@example.com', joinDate: 'Feb 01, 2025', orders: 1, spent: 12.99, status: 'New' },
  ]);

  // --- Editing State ---
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // --- Handlers ---

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Product Handlers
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
    setEditingProduct(newProduct); // Auto open edit for new product
  };

  const handleDeleteProduct = (id: number) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      setInventory(inventory.filter(p => p.id !== id));
    }
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setInventory(inventory.map(p => p.id === editingProduct.id ? editingProduct : p));
    setEditingProduct(null);
  };

  // Order Handlers
  const handleDeleteOrder = (id: string) => {
    if(window.confirm('Delete this order record?')) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const handleUpdateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    setOrders(orders.map(o => o.id === editingOrder.id ? editingOrder : o));
    setEditingOrder(null);
  };

  // Customer Handlers
  const handleDeleteCustomer = (id: number) => {
    if(window.confirm('Remove this customer?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const handleAddCustomer = () => {
     const newId = Math.max(...customers.map(c => c.id), 0) + 1;
     const newCustomer: Customer = {
       id: newId,
       name: "New User",
       email: `user${newId}@example.com`,
       joinDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
       orders: 0,
       spent: 0,
       status: "New"
     };
     setCustomers([newCustomer, ...customers]);
     setEditingCustomer(newCustomer);
  };

  const handleUpdateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCustomer) return;
    setCustomers(customers.map(c => c.id === editingCustomer.id ? editingCustomer : c));
    setEditingCustomer(null);
  };


  if (!user || user.role !== 'merchant') {
    return <div className="p-8 text-center">Access Denied</div>;
  }

  // Calculate dynamic stats
  const totalRevenue = orders.reduce((acc, curr) => curr.status !== 'Cancelled' ? acc + curr.amount : acc, 0);
  const activeOrdersCount = orders.filter(o => ['Pending', 'Processing'].includes(o.status)).length;

  const stats = [
    { title: "Total Revenue", value: `$${totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`, trend: "+12%", icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { title: "Active Orders", value: activeOrdersCount.toString(), trend: "+5%", icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Total Customers", value: customers.length.toString(), trend: "+18%", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
    { title: "Products", value: inventory.length.toString(), trend: "+2", icon: Package, color: "text-orange-600", bg: "bg-orange-50" },
  ];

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
                  {stats.map((stat, i) => (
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
                       <option>Skis</option>
                       <option>Boots</option>
                       <option>Poles</option>
                       <option>Apparel</option>
                       <option>Accessories</option>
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
