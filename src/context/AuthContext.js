import React, { createContext, useState } from 'react';

// 1️⃣ Create AuthContext
export const AuthContext = createContext();

// 2️⃣ Create AuthProvider component
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: '' });

  const login = () => {
    setIsLoggedIn(true);
    setUser({ name: 'Student' }); // You can customize name
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser({ name: '' });
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
