import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5032';

const paginationSchema = z.object({
  pageNumber: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(10),
  sortColumn: z.string().default('StudentId'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  city: z.string().optional(),
  state: z.string().optional(),
  email: z.string().optional(),
  name: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const params = paginationSchema.parse(Object.fromEntries(searchParams));
    
    // Map frontend parameters to backend API parameters
    const backendParams: any = {
      pageNumber: params.pageNumber,
      pageSize: params.pageSize,
      sortColumn: params.sortColumn,
      sortOrder: params.sortOrder,
    };

    // Map state ID to state name for backend API
    if (params.state) {
      // Fetch state name from states API
      try {
        const statesResponse = await fetch(`${API_BASE_URL}/api/locations/states`);
        const statesData = await statesResponse.json();
        if (statesData.success && statesData.data) {
          const state = statesData.data.find((s: any) => s.stateId.toString() === params.state);
          if (state) {
            backendParams.state = state.stateName;
          }
        }
      } catch (error) {
        console.error('Error fetching states for filtering:', error);
      }
    }

    // Map city ID to city name for backend API
    if (params.city) {
      // Fetch city name from cities API
      try {
        const citiesResponse = await fetch(`${API_BASE_URL}/api/locations/cities`);
        const citiesData = await citiesResponse.json();
        if (citiesData.success && citiesData.data) {
          const city = citiesData.data.find((c: any) => c.cityId.toString() === params.city);
          if (city) {
            backendParams.city = city.cityName;
          }
        }
      } catch (error) {
        console.error('Error fetching cities for filtering:', error);
      }
    }

    // Keep other filters as is
    if (params.email) {
      backendParams.email = params.email;
    }
    if (params.name) {
      backendParams.name = params.name;
    }

    const queryString = new URLSearchParams(backendParams).toString();
    console.log('Backend API URL:', `${API_BASE_URL}/api/students/paginated?${queryString}`);
    const response = await fetch(`${API_BASE_URL}/api/students/paginated?${queryString}`);
    console.log(response,'1');
    
    if (!response.ok) {
      throw new Error('Failed to fetch students');
    }
    
    const apiResponse = await response.json();
    console.log('API Response:', JSON.stringify(apiResponse, null, 2));
    
    // Transform the API response to match frontend expectations
    if (apiResponse.success && apiResponse.data) {
      const transformedData = {
        students: apiResponse.data.students || [],
        pageNumber: apiResponse.data.pageNumber || params.pageNumber,
        pageSize: apiResponse.data.pageSize || params.pageSize,
        totalRecords: apiResponse.data.totalRecords || 0,
        totalPages: apiResponse.data.totalPages || 1,
        sort: {
          column: params.sortColumn,
          order: params.sortOrder
        },
        filters: {
          city: params.city,
          state: params.state,
          email: params.email,
          name: params.name
        }
      };
      return NextResponse.json(transformedData);
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const response = await fetch(`${API_BASE_URL}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create student');
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}