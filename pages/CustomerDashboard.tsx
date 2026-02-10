import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Package, User, MapPin, CreditCard, LogOut, ChevronRight, Clock } from 'lucide-react';

interface OrderDisplay {
  id: string;
  date: string;
  total: number;
  status: string;
  items: string;
}

const CustomerDashboard = () => {
  const { user, logout, setUserFromApi } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState<OrderDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ firstName: '', lastName: '', phone: '', address: '' });
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/dashboard/ecommerce/orders?limit=50', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          const rows = data.orders || [];
          setOrders(rows.map((o: { order_number: string; created_at: string; total: number; status: string; line_items?: { name?: string }[] }) => {
            const items = Array.isArray(o.line_items) ? o.line_items : [];
            const itemNames = items.map((li: { name?: string }) => li.name).filter(Boolean).join(', ') || 'Order';
            return {
              id: o.order_number,
              date: new Date(o.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              total: (o.total || 0) / 100,
              status: (o.status || '').charAt(0).toUpperCase() + (o.status || '').slice(1),
              items: itemNames,
            };
          }));
        }
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (user) {
      const parts = (user.name || '').trim().split(/\s+/);
      setProfile({
        firstName: parts[0] || '',
        lastName: user.last_name ?? parts.slice(1).join(' ') ?? '',
        phone: user.phone ?? '',
        address: user.address ?? '',
      });
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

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
                {loading ? (
                  <p className="text-slate-500">Loading orders…</p>
                ) : orders.length === 0 ? (
                  <p className="text-slate-500">No orders yet. Place an order in the shop!</p>
                ) : (
                <div className="space-y-4">
                  {orders.map(order => (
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
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h2 className="text-xl font-bold text-primary mb-6">Profile Details</h2>
                <form
                  className="space-y-6 max-w-lg"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setProfileMessage(null);
                    setProfileSaving(true);
                    try {
                      const res = await fetch('/api/auth/me', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({
                          full_name: [profile.firstName, profile.lastName].filter(Boolean).join(' ').trim() || profile.firstName || user?.name,
                          last_name: profile.lastName || null,
                          phone: profile.phone || null,
                          address: profile.address || null,
                        }),
                      });
                      const data = await res.json();
                      if (data.success && data.user) {
                        setUserFromApi(data.user);
                        setProfileMessage({ type: 'success', text: 'Profile saved.' });
                      } else {
                        setProfileMessage({ type: 'error', text: data.error || 'Failed to save' });
                      }
                    } catch {
                      setProfileMessage({ type: 'error', text: 'Network error' });
                    } finally {
                      setProfileSaving(false);
                    }
                  }}
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">First Name</label>
                      <input
                        type="text"
                        value={profile.firstName}
                        onChange={e => setProfile(p => ({ ...p, firstName: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Last Name</label>
                      <input
                        type="text"
                        value={profile.lastName}
                        onChange={e => setProfile(p => ({ ...p, lastName: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                    <input type="email" value={user?.email ?? ''} disabled className="w-full bg-slate-100 border border-slate-200 rounded-lg p-3 text-sm text-slate-500 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Address</label>
                    <textarea
                      value={profile.address}
                      onChange={e => setProfile(p => ({ ...p, address: e.target.value }))}
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-accent outline-none"
                    />
                  </div>
                  {profileMessage && (
                    <p className={profileMessage.type === 'success' ? 'text-green-600 text-sm' : 'text-red-600 text-sm'}>
                      {profileMessage.text}
                    </p>
                  )}
                  <button type="submit" disabled={profileSaving} className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors disabled:opacity-50">
                    {profileSaving ? 'Saving…' : 'Save Changes'}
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
