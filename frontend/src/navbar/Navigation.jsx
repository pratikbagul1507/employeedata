import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Navigation = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get('http://localhost:3000/check-auth', {
          withCredentials: true
        });
        setIsLoggedIn(response.data.loggedIn);
      } catch (error) {
        setIsLoggedIn(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3000/logout', {}, {
        withCredentials: true
      });
      setIsLoggedIn(false);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="w-full flex items-center justify-end space-x-2 p-2 bg-slate-100 backdrop-blur-md rounded-xl border border-slate-200 shadow-sm">
      
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          "px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 " +
          (isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white")
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          "px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 " +
          (isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white")
        }
      >
        About
      </NavLink>

      <NavLink
        to="/contact"
        className={({ isActive }) =>
          "px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 " +
          (isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white")
        }
      >
        Contact
      </NavLink>

      {!isLoggedIn && (
        <>
          <NavLink
            to="/register"
            className={({ isActive }) =>
              "px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 " +
              (isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white")
            }
          >
            Register
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              "px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 " +
              (isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white")
            }
          >
            Login
          </NavLink>
        </>
      )}

      {isLoggedIn && (
        <>
          <NavLink
            to="/welcome"
            className={({ isActive }) =>
              "px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 " +
              (isActive ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white")
            }
          >
            Dashboard
          </NavLink>
          
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 bg-red-600 text-white hover:bg-red-700 shadow-sm"
          >
            Logout
          </button>
        </>
      )}

    </div>
  )
}

export default Navigation
