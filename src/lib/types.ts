// lib/types.ts
export interface Student {
  studentId: number;
  fullName: string;
  email: string;
  phone: string;
  classId: number;
  birthDate: string;
  address: string;
  cityId: number;
  stateId: number;
  cityName?: string;
  stateName?: string;
}

export interface State {
  stateId: number;
  stateName: string;
}

export interface City {
  cityId: number;
  cityName: string;
  stateId: number;
}

export interface PaginatedStudentResult {
  students: Student[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
  sort: {
    column: string;
    order: string;
  };
  filters: {
    city?: string;
    state?: string;
    email?: string;
    name?: string;
  };
}

export interface StudentFilters {
  stateId?: number;
  cityId?: number;
  name?: string;
  email?: string;
}

export interface StudentFormData {
  fullName: string;
  email: string;
  phone: string;
  classId: number;
  birthDate: string;
  address: string;
  cityId: number;
  stateId: number;
}