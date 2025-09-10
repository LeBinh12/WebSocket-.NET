import { useState } from "react";
import { userApi } from "../api/userApi";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { connectSocket, disconnectSocket } from "../services/socketService";

export const useAuth = () => {
  const { login: saveUser } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigator = useNavigate();

  const login = async (userName, passwordHash) => {
    setLoading(true);
    setError(null);
    try {
      const data = await userApi.login({ userId: 0, userName, passwordHash });
      if (data.succeeded) {
        saveUser(data.data);
        connectSocket(data.data.userId);
        navigator("/chat");
      }
      return data;
    } catch (err) {
      setError(err.message || "Đăng nhập thất bại");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
