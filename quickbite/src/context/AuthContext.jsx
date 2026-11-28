import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext();

const initialUser = {
  name: "Vikas N",
  email: "vikas@quickbite.com",
  phone: "+91 9876543210"
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(initialUser);

  const login = (email, password) => {
    if (!email || !password) return false;
    setUser({
      name: "QuickBite User",
      email,
      phone: "+91 9000000000"
    });
    return true;
  };

  const register = ({ name, email, phone, password }) => {
    if (!name || !email || !phone || !password) return false;
    setUser({ name, email, phone });
    return true;
  };

  const updateProfile = (updates) => {
    setUser((current) => ({ ...(current || initialUser), ...updates }));
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({ user, login, register, updateProfile, logout }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
