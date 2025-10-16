'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { studentFormSchema, type StudentFormData } from '@/lib/validations';
import { useStudent } from '@/hooks/useStudents';
import { useLocations } from '@/hooks/useLocations';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { ArrowLeft, Save, X } from 'lucide-react';

interface StudentFormProps {
  studentId?: number;
  onSuccess?: () => void;
}

export function StudentForm({ studentId, onSuccess }: StudentFormProps) {
  const router = useRouter();
  const isEditMode = Boolean(studentId);
  
  const { student, isLoading: studentLoading } = useStudent(studentId || null);
  const { states } = useLocations();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentFormSchema)
  });

  const watchedStateId = watch('stateId');
  const { cities } = useLocations(watchedStateId);

  // Load student data in edit mode
  useEffect(() => {
    if (isEditMode && student && !studentLoading) {
      reset({
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        classId: student.classId,
        birthDate: format(new Date(student.birthDate), 'yyyy-MM-dd'),
        address: student.address,
        stateId: student.stateId,
        cityId: student.cityId,
      });
    }
  }, [student, studentLoading, isEditMode, reset]);

  // Reset city when state changes
  useEffect(() => {
    if (watchedStateId) {
      setValue('cityId', 0);
    }
  }, [watchedStateId, setValue]);

  const onSubmit = async (data: StudentFormData) => {
    try {
      if (isEditMode) {
        await api.updateStudent(studentId!, data);
        toast.success('Student updated successfully');
      } else {
        await api.createStudent(data);
        toast.success('Student created successfully');
      }
      
      onSuccess?.();
      router.push('/students');
    } catch (error) {
      toast.error(isEditMode ? 'Failed to update student' : 'Failed to create student');
    }
  };

  const handleCancel = () => {
    router.push('/students');
  };

  if (isEditMode && studentLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-orange-600">Loading student data...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="border-orange-300 text-orange-600 hover:bg-orange-50"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-bold text-orange-800">
          {isEditMode ? 'Edit Student' : 'Add Student'}
        </h1>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg border border-orange-200 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-orange-800 mb-1">
              Full Name *
            </label>
            <Input
              id="fullName"
              {...register('fullName')}
              className={`border-orange-300 focus:border-orange-500 ${errors.fullName ? 'border-red-500' : ''}`}
              placeholder="Enter full name"
            />
            {errors.fullName && (
              <p className="text-red-600 text-sm mt-1">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-orange-800 mb-1">
              Email *
            </label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              className={`border-orange-300 focus:border-orange-500 ${errors.email ? 'border-red-500' : ''}`}
              placeholder="Enter email address"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Phone and Class ID Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-orange-800 mb-1">
                Phone Number *
              </label>
              <Input
                id="phone"
                {...register('phone')}
                className={`border-orange-300 focus:border-orange-500 ${errors.phone ? 'border-red-500' : ''}`}
                placeholder="10-digit phone number"
                maxLength={10}
              />
              {errors.phone && (
                <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="classId" className="block text-sm font-medium text-orange-800 mb-1">
                Class ID *
              </label>
              <Input
                id="classId"
                type="number"
                {...register('classId', { valueAsNumber: true })}
                className={`border-orange-300 focus:border-orange-500 ${errors.classId ? 'border-red-500' : ''}`}
                placeholder="1-12"
                min={1}
                max={12}
              />
              {errors.classId && (
                <p className="text-red-600 text-sm mt-1">{errors.classId.message}</p>
              )}
            </div>
          </div>

          {/* Birth Date */}
          <div>
            <label htmlFor="birthDate" className="block text-sm font-medium text-orange-800 mb-1">
              Birth Date *
            </label>
            <Input
              id="birthDate"
              type="date"
              {...register('birthDate')}
              className={`border-orange-300 focus:border-orange-500 ${errors.birthDate ? 'border-red-500' : ''}`}
              min="2000-01-02"
            />
            {errors.birthDate && (
              <p className="text-red-600 text-sm mt-1">{errors.birthDate.message}</p>
            )}
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-orange-800 mb-1">
              Address *
            </label>
            <Input
              id="address"
              {...register('address')}
              className={`border-orange-300 focus:border-orange-500 ${errors.address ? 'border-red-500' : ''}`}
              placeholder="Enter address"
            />
            {errors.address && (
              <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>
            )}
          </div>

          {/* State and City Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="stateId" className="block text-sm font-medium text-orange-800 mb-1">
                State *
              </label>
              <Select
                value={watchedStateId?.toString() || ''}
                onValueChange={(value) => setValue('stateId', parseInt(value))}
              >
                <SelectTrigger className={`border-orange-300 focus:border-orange-500 ${errors.stateId ? 'border-red-500' : ''}`}>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {Array.isArray(states) && states.map((state) => (
                    <SelectItem key={state.stateId} value={state.stateId.toString()}>
                      {state.stateName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.stateId && (
                <p className="text-red-600 text-sm mt-1">{errors.stateId.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="cityId" className="block text-sm font-medium text-orange-800 mb-1">
                City *
              </label>
              <Select
                value={watch('cityId')?.toString() || ''}
                onValueChange={(value) => setValue('cityId', parseInt(value))}
                disabled={!watchedStateId}
              >
                <SelectTrigger className={`border-orange-300 focus:border-orange-500 ${errors.cityId ? 'border-red-500' : ''}`}>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {Array.isArray(cities) && cities.map((city) => (
                    <SelectItem key={city.cityId} value={city.cityId.toString()}>
                      {city.cityName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.cityId && (
                <p className="text-red-600 text-sm mt-1">{errors.cityId.message}</p>
              )}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center space-x-4 pt-6">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? 'Saving...' : 'Save Student'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}