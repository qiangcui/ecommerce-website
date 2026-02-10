
import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import SSTC from './pages/SSTC';
import Haymaker from './pages/Haymaker';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import TrailTickets from './pages/TrailTickets';
import TicketDetail from './pages/TicketDetail';
import Rentals from './pages/Rentals';
import RentalDetail from './pages/RentalDetail';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CustomerDashboard from './pages/CustomerDashboard';
import MerchantDashboard from './pages/MerchantDashboard';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Route Guards
const ProtectedRoute = ({ children, allowedRole }: { children?: React.ReactNode, allowedRole?: 'admin' | 'customer' | 'merchant' | ('admin' | 'merchant')[] }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole) {
    const allowed = Array.isArray(allowedRole) ? allowedRole : [allowedRole];
    if (!allowed.includes(user.role)) {
      // Redirect to the correct dashboard if role mismatches
      if (user.role === 'admin' || user.role === 'merchant') return <Navigate to="/dashboard/merchant" replace />;
      return <Navigate to="/dashboard/customer" replace />;
    }
  }

  return <>{children}</>;
};

interface LayoutProps {
  children?: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  // Hide header/footer on Merchant Dashboard for a cleaner app-like feel if desired, 
  // but for this requirement we kept the header to allow navigation.
  // We can hide Footer on merchant dashboard to maximize space.
  const isMerchantDash = location.pathname.includes('/dashboard/merchant');

  return (
    <div className="flex flex-col min-h-screen font-sans antialiased text-slate-800 bg-white">
      {/* Conditionally render main header or a simplified one? We used standard header in code. */}
      {!isMerchantDash && <Header />}
      
      {/* Add padding top for pages other than home to account for fixed header */}
      <main className={`flex-grow ${!isHome && !isMerchantDash ? 'pt-[120px] lg:pt-[140px]' : ''}`}>
        {children}
      </main>
      
      {!isMerchantDash && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/sstc-info" element={<SSTC />} />
              <Route path="/haymaker-info" element={<Haymaker />} />
              <Route path="/booking/lessons" element={<Lessons />} />
              <Route path="/lesson/:id" element={<LessonDetail />} />
              <Route path="/booking/tickets" element={<TrailTickets />} />
              <Route path="/ticket/:id" element={<TicketDetail />} />
              <Route path="/booking/rentals" element={<Rentals />} />
              <Route path="/rental/:id" element={<RentalDetail />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/booking/:type" element={<Booking />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              {/* Protected Routes */}
              <Route 
                path="/dashboard/customer" 
                element={
                  <ProtectedRoute allowedRole="customer">
                    <CustomerDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/merchant" 
                  element={
                  <ProtectedRoute allowedRole={['admin', 'merchant']}>
                    <MerchantDashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Generic Account Redirect */}
              <Route path="/account" element={<ProtectedRoute><Navigate to="/" /></ProtectedRoute>} /> 
            </Routes>
          </Layout>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
