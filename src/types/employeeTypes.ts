export type Employee = {
  id: number;
  employeeCode: string;
  employeeName: string;
  companyId: number;
  departmentId: number;
  teamId: number | null;
  dateOfJoining: string;
  status: string;
  isActive: boolean;
};

export type EmployeeListData = {
  items: Employee[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
};

export type ApiResponse<T> = {
  success: boolean;
  statusCode: number;
  message: string;
  data: T | null;
  errors: unknown;
  traceId: string;
};