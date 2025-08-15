import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isUserLogged, setIsUserLogged] = useState(
    !!localStorage.getItem("authToken")
  );

  const [user, setUser] = useState(null);

  const login = (token) => {
    localStorage.setItem("authToken", token);
    setIsUserLogged(true);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    setIsUserLogged(false);
  };

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      fetch("http://localhost:8080/api/user/getUser", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then((data) => {
          console.log("User data fetched:", data);
          setIsUserLogged(true);
          setUser(data.name); // adjust according to your API response
        })
        .catch(() => logout());
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isUserLogged, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

// Remove useAuth from this file and import it from useAuth.js
