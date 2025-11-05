import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../style/Wrapper.css';


const Wrapper = ({ token, handleLogout, children }) => {
  const navigate = useNavigate();

  const logout = () => {
    handleLogout();
    navigate('/login');
  };

  return (
    <div className="wrapper-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="#" className="logo">
            <h1 class="brand-name">𝕲𝖔𝖜𝖙𝖍𝖆𝖒 𝕿𝖗𝖆𝖛𝖊𝖑𝖘</h1>
          </Link>
          <Link to="/" className="nav-link">
            <span>Home</span>
          </Link>
          {token && (
            <Link to="/my-bookings" className="nav-link">
              My Bookings
            </Link>
          )}
        </div>

        <div className="nav-right">
          {token ? (
            <button onClick={logout} className="btn logout-btn">
              Logout
            </button>
          ) : (
            <>
              <Link to="/register" className="btn register-btn">
                Register
              </Link>
              <Link to="/login" className="btn login-btn">
                Login
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Main content */}
      <main className="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} TravelEase. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Wrapper;
