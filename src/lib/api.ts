// lib/api.ts
import { Student, PaginatedStudentResult, State, City, StudentFormData } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new ApiError(response.status, errorText || response.statusText);
  }

  return response.json();
}

export const api = {
  // Students
  getStudentsPaginated: async (params: {
    pageNumber?: number;
    pageSize?: number;
    sortColumn?: string;
    sortOrder?: 'asc' | 'desc';
    city?: string;
    state?: string;
    email?: string;
    name?: string;
  }): Promise<PaginatedStudentResult> => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    
    return fetchApi<PaginatedStudentResult>(`/api/students?${searchParams}`);
  },

  getStudent: async (id: number): Promise<Student> => {
    return fetchApi<Student>(`/api/students/${id}`);
  },

  createStudent: async (student: StudentFormData): Promise<Student> => {
    return fetchApi<Student>('/api/students', {
      method: 'POST',
      body: JSON.stringify(student),
    });
  },

  updateStudent: async (id: number, student: StudentFormData): Promise<Student> => {
    return fetchApi<Student>(`/api/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ ...student, studentId: id }),
    });
  },

  deleteStudent: async (id: number): Promise<void> => {
    return fetchApi<void>(`/api/students/${id}`, {
      method: 'DELETE',
    });
  },

  // Locations
  getStates: async (): Promise<State[]> => {
    return fetchApi<State[]>('/api/locations/states');
  },

  getCities: async (stateId?: number): Promise<City[]> => {
    const endpoint = stateId 
      ? `/api/locations/cities?stateId=${stateId}`
      : '/api/locations/cities';
    return fetchApi<City[]>(endpoint);
  },
};