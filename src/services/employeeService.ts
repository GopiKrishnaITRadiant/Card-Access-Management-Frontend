import { apiClient } from "../api/http";
import type { ApiResponse, EmployeeListData } from "../types/employeeTypes";

export async function getEmployees(
  pageNumber = 1,
  pageSize = 10,
  search?: string,
  status?: string
): Promise<EmployeeListData> {
  const params = new URLSearchParams({
    pageNumber: String(pageNumber),
    pageSize: String(pageSize),
  });

  if (search) {
    params.set("search", search);
  }

  if (status) {
    params.set("status", status);
  }

  const response = await apiClient.get(`/api/Employees?${params.toString()}`, {
    headers: {
      Accept: "application/json",
    },
  });

  const result: ApiResponse<EmployeeListData> = await response.data;

  if (!result.success || !result.data) {
    throw new Error(result.message || "Unable to load employees.");
  }

  return result.data;
}