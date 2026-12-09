import { apiClient } from "../api/http";

export async function UserLogin(
  email: string,
  password: string,
): Promise<void> {
  await apiClient.post("/api/auth/login", {
    email,
    password,
  });
}
