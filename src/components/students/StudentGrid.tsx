'use client';

import React, { useState, useMemo } from 'react';
import { useStudents } from '@/hooks/useStudents';
import { Student } from '@/lib/types';
import { format } from 'date-fns';
import { 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Edit2, 
  Trash2, 
  Plus,
  Search,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';
import { useLocations } from '@/hooks/useLocations';
import { api } from '@/lib/api';
import { toast } from 'sonner';

interface StudentGridProps {
  onStudentUpdate?: () => void;
}

export function StudentGrid({ onStudentUpdate }: StudentGridProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortColumn, setSortColumn] = useState('StudentId');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    state: '',
    city: '',
  });

  const { states } = useLocations();
  const stateIdForCities = filters.state && filters.state !== '' ? parseInt(filters.state) : undefined;
  const { cities } = useLocations(stateIdForCities);

  const {
    students,
    pagination,
    isLoading,
    error,
    mutate
  } = useStudents({
    pageNumber: currentPage,
    pageSize,
    sortColumn,
    sortOrder,
    ...filters
  });

  // Debug logging
  console.log('StudentGrid Debug:', {
    students,
    pagination,
    isLoading,
    error,
    studentsLength: students?.length
  });

  // Test direct API call
  React.useEffect(() => {
    const testApiCall = async () => {
      try {
        const response = await fetch('/api/students?pageNumber=1&pageSize=10&sortColumn=StudentId&sortOrder=asc');
        const data = await response.json();
        console.log('Direct API call result:', data);
      } catch (error) {
        console.error('Direct API call error:', error);
      }
    };
    testApiCall();
  }, []);

  const handleSort = (column: string) => {
    if (column === sortColumn) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const handleFilterChange = (key: string, value: string) => {
    const filterValue = value === 'all' ? '' : value;
    setFilters(prev => ({ ...prev, [key]: filterValue }));
    setCurrentPage(1);
  };

  const handleStateChange = (stateId: string) => {
    const stateValue = stateId === 'all' ? '' : stateId;
    setFilters(prev => ({
      ...prev,
      state: stateValue,
      city: '' // Reset city when state changes
    }));
    setCurrentPage(1);
  };

  const handleDelete = async (student: Student) => {
    if (!confirm(`Are you sure you want to delete ${student.fullName}?`)) {
      return;
    }

    try {
      await api.deleteStudent(student.studentId);
      toast.success('Student deleted successfully');
      mutate();
      onStudentUpdate?.();
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  const SortableHeader = ({ column, children }: { column: string; children: React.ReactNode }) => (
    <th className="px-4 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider cursor-pointer hover:bg-orange-50"
        onClick={() => handleSort(column)}>
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        <ArrowUpDown className="h-3 w-3" />
      </div>
    </th>
  );

  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        Error loading students: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-800">Student List</h1>
        <Button
          onClick={() => router.push('/students/new')}
          className="bg-orange-600 hover:bg-orange-700 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Student
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-orange-800 mb-1">
              Filter by Name
            </label>
            <Input
              placeholder="Enter name..."
              value={filters.name}
              onChange={(e) => handleFilterChange('name', e.target.value)}
              className="border-orange-300 focus:border-orange-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-orange-800 mb-1">
              Filter by Email
            </label>
            <Input
              placeholder="Enter email..."
              value={filters.email}
              onChange={(e) => handleFilterChange('email', e.target.value)}
              className="border-orange-300 focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-orange-800 mb-1">
              Filter by State
            </label>
            <Select value={filters.state || 'all'} onValueChange={handleStateChange}>
              <SelectTrigger className="border-orange-300 focus:border-orange-500">
                <SelectValue placeholder="Select state..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {Array.isArray(states) && states.map((state) => (
                  <SelectItem key={state.stateId} value={state.stateId.toString()}>
                    {state.stateName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-orange-800 mb-1">
              Filter by City
            </label>
            <Select 
              value={filters.city || 'all'} 
              onValueChange={(value) => handleFilterChange('city', value)}
              disabled={!filters.state}
            >
              <SelectTrigger className="border-orange-300 focus:border-orange-500">
                <SelectValue placeholder="Select city..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {Array.isArray(cities) && cities.map((city) => (
                  <SelectItem key={city.cityId} value={city.cityId.toString()}>
                    {city.cityName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Page Size Selector */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-orange-800">Show:</span>
        <Select value={pageSize.toString()} onValueChange={(value) => {
          setPageSize(parseInt(value));
          setCurrentPage(1);
        }}>
          <SelectTrigger className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5</SelectItem>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="15">15</SelectItem>
            <SelectItem value="20">20</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-sm text-orange-800">entries</span>
      </div>

      {/* Data Grid */}
      <div className="bg-white rounded-lg border border-orange-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-orange-200">
            <thead className="bg-orange-100">
              <tr>
                <SortableHeader column="StudentId">ID</SortableHeader>
                <SortableHeader column="FullName">Full Name</SortableHeader>
                <SortableHeader column="Email">Email</SortableHeader>
                <SortableHeader column="Phone">Phone</SortableHeader>
                <SortableHeader column="ClassId">Class</SortableHeader>
                <SortableHeader column="BirthDate">Birth Date</SortableHeader>
                <SortableHeader column="Address">Address</SortableHeader>
                <SortableHeader column="CityName">City</SortableHeader>
                <SortableHeader column="StateName">State</SortableHeader>
                <th className="px-4 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-orange-100">
              {isLoading ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-orange-600">
                    Loading students...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-orange-600">
                    No students found
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.studentId} className="hover:bg-orange-25">
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {student.studentId}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-orange-900">
                      {student.fullName}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {student.email}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {student.phone}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {student.classId}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {format(new Date(student.birthDate), 'dd-MM-yyyy')}
                    </td>
                    <td className="px-4 py-4 text-sm text-orange-900 max-w-xs truncate">
                      {student.address}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {student.cityName}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-orange-900">
                      {student.stateName}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => router.push(`/students/${student.studentId}`)}
                        className="border-blue-300 text-blue-600 hover:bg-blue-50"
                      >
                        <Edit2 className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(student)}
                        className="border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-orange-700">
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, pagination.totalRecords)} of {pagination.totalRecords} results
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              First
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <span className="text-sm text-orange-700">
              Page {currentPage} of {pagination.totalPages}
            </span>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === pagination.totalPages}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(pagination.totalPages)}
              disabled={currentPage === pagination.totalPages}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              Last
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}