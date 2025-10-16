// hooks/useStudents.ts
import useSWR from 'swr';
import { api } from '@/lib/api';
import { PaginatedStudentResult, Student } from '@/lib/types';

export interface UseStudentsParams {
  pageNumber?: number;
  pageSize?: number;
  sortColumn?: string;
  sortOrder?: 'asc' | 'desc';
  city?: string;
  state?: string;
  email?: string;
  name?: string;
}

export function useStudents(params: UseStudentsParams = {}) {
  const key = ['students', 'paginated', params];
  
  const { data, error, isLoading, mutate } = useSWR(
    key,
    () => api.getStudentsPaginated(params),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      onSuccess: (data) => {
        console.log('SWR Success - Received data:', data);
      },
      onError: (error) => {
        console.error('SWR Error:', error);
      }
    }
  );

  return {
    students: data?.students || [],
    pagination: data ? {
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalRecords: data.totalRecords,
      totalPages: data.totalPages,
    } : null,
    sort: data?.sort,
    filters: data?.filters,
    isLoading,
    error,
    mutate,
  };
}

export function useStudent(id: number | null) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? ['students', id] : null,
    () => id ? api.getStudent(id) : null,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    student: data,
    isLoading,
    error,
    mutate,
  };
}