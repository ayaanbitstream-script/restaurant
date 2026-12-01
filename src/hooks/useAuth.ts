import { useEffect, useState } from "react";
import authChecker, { type User } from "../utils/authChecker";

const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const userData = await authChecker();
      setUser(userData);
      setLoading(false);
    };

    checkUser();

    window.addEventListener("foodie-auth-changed", checkUser);
    window.addEventListener("storage", checkUser);
    return () => {
      window.removeEventListener("foodie-auth-changed", checkUser);
      window.removeEventListener("storage", checkUser);
    };
  }, []);

  return {
    user,
    isAuthenticated: !!user,
    loading,
  };
};

export default useAuth;
