import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminMobiles from './pages/admin/AdminMobiles';
import AdminMobileForm from './pages/admin/AdminMobileForm';
import AdminOrders from './pages/admin/AdminOrders';

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerMobiles from './pages/customer/CustomerMobiles';
import CustomerCart from './pages/customer/CustomerCart';
import CustomerOrders from './pages/customer/CustomerOrders';
import ShippingAddress from './pages/customer/ShippingAddress';

// Other Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Unauthorized Page */}
              <Route path="/unauthorized" element={
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                  <h1>Unauthorized Access</h1>
                  <p>You don't have permission to access this page.</p>
                </div>
              } />

              {/* Profile - Protected (Any authenticated user) */}
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />

              {/* Admin Routes - Protected (Admin only) */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminUsers />
                </ProtectedRoute>
              } />
              <Route path="/admin/mobiles" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminMobiles />
                </ProtectedRoute>
              } />
              <Route path="/admin/mobiles/new" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminMobileForm />
                </ProtectedRoute>
              } />
              <Route path="/admin/mobiles/edit/:id" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminMobileForm />
                </ProtectedRoute>
              } />
              <Route path="/admin/orders" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminOrders />
                </ProtectedRoute>
              } />

              {/* Customer Routes - Protected (Customer only) */}
              <Route path="/customer/dashboard" element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerDashboard />
                </ProtectedRoute>
              } />
              <Route path="/customer/mobiles" element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerMobiles />
                </ProtectedRoute>
              } />
              <Route path="/customer/cart" element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerCart />
                </ProtectedRoute>
              } />
              <Route path="/customer/shipping" element={
                <ProtectedRoute requiredRole="customer">
                  <ShippingAddress />
                </ProtectedRoute>
              } />
              <Route path="/customer/orders" element={
                <ProtectedRoute requiredRole="customer">
                  <CustomerOrders />
                </ProtectedRoute>
              } />

              {/* 404 Not Found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
