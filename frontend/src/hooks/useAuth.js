import { useEffect, useState } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem("userInfo");
    if (raw) setUser(JSON.parse(raw));
    setLoading(false);
  }, []);

  const login = (userInfo) => {
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
    setUser(userInfo);
  };

  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
  };

  return { user, loading, login, logout };
}
