import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5032';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stateId = searchParams.get('stateId');
    
    const url = stateId 
      ? `${API_BASE_URL}/api/locations/cities?stateId=${stateId}`
      : `${API_BASE_URL}/api/locations/cities`;
      
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Failed to fetch cities');
    }
    
    const apiResponse = await response.json();
    console.log('Cities API Response:', JSON.stringify(apiResponse, null, 2));
    
    // Transform the API response to match frontend expectations
    if (apiResponse.success && apiResponse.data) {
      return NextResponse.json(apiResponse.data);
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.error('Error fetching cities:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}