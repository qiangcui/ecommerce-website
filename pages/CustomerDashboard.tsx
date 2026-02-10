
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Package, User, MapPin, CreditCard, LogOut, ChevronRight, Clock } from 'lucide-react';

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const mockOrders = [
    { id: 'ORD-7782', date: 'Feb 4, 2025', total: 450.00, status: 'Shipped', items: 'Pro Skate Skis 3000' },
    { id: 'ORD-7211', date: 'Jan 15, 2025', total: 65.00, status: 'Delivered', items: 'Ski Wax Kit' },
    { id: 'ORD-6998', date: 'Dec 22, 2024', total: 185.00, status: 'Delivered', items: 'Thermal Nordic Jacket' },
  ];

  if (!user || user.role !== 'customer') {
    return <div className="p-8 text-center">Access Denied</div>;
  }

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-primary font-display">My Account</h1>
            <p className="text-slate-500">Welcome back, {user.name}</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <nav className="flex flex-col">
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center gap-3 px-6 py-4 text-sm font-bold text-left transition-colors border-l-4 ${activeTab === 'orders' ? 'border-accent bg-sky-50 text-accent' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <Package className="h-5 w-5" /> Order History
                </button>
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center gap-3 px-6 py-4 text-sm font-bold text-left transition-colors border-l-4 ${activeTab === 'profile' ? 'border-accent bg-sky-50 text-accent' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <User className="h-5 w-5" /> Profile Details
                </button>
                <button 
                  onClick={() => setActiveTab('addresses')}
                  className={`flex items-center gap-3 px-6 py-4 text-sm font-bold text-left transition-colors border-l-4 ${activeTab === 'addresses' ? 'border-accent bg-sky-50 text-accent' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <MapPin className="h-5 w-5" /> Addresses
                </button>
                <button 
                  onClick={() => setActiveTab('payment')}
                  className={`flex items-center gap-3 px-6 py-4 text-sm font-bold text-left transition-colors border-l-4 ${activeTab === 'payment' ? 'border-accent bg-sky-50 text-accent' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                >
                  <CreditCard className="h-5 w-5" /> Payment Methods
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h2 className="text-xl font-bold text-primary mb-6">Recent Orders</h2>
                <div className="space-y-4">
                  {mockOrders.map(order => (
                    <div key={order.id} className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-all bg-slate-50/50">
                      <div className="mb-4 sm:mb-0 w-full sm:w-auto">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-bold text-slate-900">{order.id}</span>
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {order.date}
                        </p>
                        <p className="text-sm font-medium text-slate-700 mt-2">{order.items}</p>
                      </div>
                      <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                        <span className="font-black text-lg text-primary">${order.total.toFixed(2)}</span>
                        <button className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                          <ChevronRight className="h-5 w-5 text-slate-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h2 className="text-xl font-bold text-primary mb-6">Profile Details</h2>
                <form className="space-y-6 max-w-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">First Name</label>
                      <input type="text" defaultValue="Jane" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                    <input type="email" defaultValue={user.email} disabled className="w-full bg-slate-100 border border-slate-200 rounded-lg p-3 text-sm text-slate-500 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Phone</label>
                    <input type="tel" defaultValue="(555) 123-4567" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none" />
                  </div>
                  <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
                    Save Changes
                  </button>
                </form>
              </div>
            )}
            
            {(activeTab === 'addresses' || activeTab === 'payment') && (
               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Clock className="h-6 w-6 text-slate-300" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900">Coming Soon</h3>
                  <p className="text-slate-500">This feature is under development.</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
