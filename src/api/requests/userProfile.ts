import api from "../axios";

export interface UserProfile {
  id: string;
  username: string;
  email: string;
}

export interface UpdateUserProfileData {
  username?: string;
  email?: string;
  password?: string;
}

export const getUserProfile = async (): Promise<UserProfile> => {
  const response = await api.get("/users/profile");
  const data = response.data as UserProfile & { name?: string };

  return {
    id: data.id,
    username: data.username || data.name || "", // 👈 این خط مشکل را حل می‌کند
    email: data.email,
  };
};

export const updateUserProfile = async (
  userData: UpdateUserProfileData
): Promise<UserProfile> => {
  const response = await api.put("/users/profile", userData);
  const data = response.data as UserProfile & { name?: string };

  return {
    id: data.id,
    username: data.username || data.name || "",
    email: data.email,
  };
};
