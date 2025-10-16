import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5032';

export async function GET() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/locations/states`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch states');
    }
    
    const apiResponse = await response.json();
    console.log('States API Response:', JSON.stringify(apiResponse, null, 2));
    
    // Transform the API response to match frontend expectations
    if (apiResponse.success && apiResponse.data) {
      return NextResponse.json(apiResponse.data);
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.error('Error fetching states:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}