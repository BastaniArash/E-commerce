import api from "../axios";

export const updateUser = async (
  id: string,
  data: { username?: string; email?: string; isAdmin?: boolean }
) => {
  const response = await api.put(`/users/${id}`, data);
  return response.data;
};
