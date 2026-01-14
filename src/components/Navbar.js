import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin, isCustomer } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/">Mobile Store</NavLink>
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
            Contact
          </NavLink>
        </li>

        {user ? (
          <>
            {isAdmin() && (
              <>
                <li>
                  <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                    Admin Dashboard
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/admin/mobiles" className={({ isActive }) => isActive ? 'active' : ''}>
                    Manage Mobiles
                  </NavLink>
                </li>
              </>
            )}

            {isCustomer() && (
              <>
                <li>
                  <NavLink to="/customer/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                    Dashboard
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/customer/mobiles" className={({ isActive }) => isActive ? 'active' : ''}>
                    Shop
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/customer/cart" className={({ isActive }) => isActive ? 'active' : ''}>
                    Cart
                  </NavLink>
                </li>
              </>
            )}

            <li>
              <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
                Profile
              </NavLink>
            </li>
            <li>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
            <li className="user-welcome">
              Welcome, {user.role === 'admin' ? 'Admin' : "Customer"}!
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/register" className={({ isActive }) => isActive ? 'active' : ''}>
                Register
              </NavLink>
            </li>
            <li>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>
                Login
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;

