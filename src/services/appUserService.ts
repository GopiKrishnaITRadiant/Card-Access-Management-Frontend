import { apiClient } from "../api/http";
import type { AppUser } from "../types/AppUserTypes";

interface ApiResponse<T> {
  data: T;
}

export async function getAppUsers(): Promise<AppUser[]> {
  try {
    const response = await apiClient.get<ApiResponse<AppUser[]>>("api/AppUsers");
    return response.data.data;
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unable to load app users.";

    throw new Error(message);
  }
}