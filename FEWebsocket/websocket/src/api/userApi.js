import axios from "axios";

const BASE_URL = "https://localhost:44312/api/User";

export const userApi = {
  login: async (data) => {
    try {
      const response = await axios.post(`${BASE_URL}/authenticate`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Lỗi kết nối server" };
    }
  },

  getAllUsers: async () => {
    const res = await axios.get(`${BASE_URL}/get-all-users`);
    return res.data;
  },
};
