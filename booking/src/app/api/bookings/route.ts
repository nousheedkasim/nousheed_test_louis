import { NextRequest, NextResponse } from 'next/server';

type BookingData = {
  reference_number: string;
  start_date: string;
  //end_date: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | '';
  total_price: number;
  currency: string;
  notes?: string;
};

export async function POST(req: NextRequest) {
  const token = localStorage.getItem("auth_token"); // check token
  try {
    const data: BookingData = await req.json();

    // Optional: basic server-side validation
    if (!data.reference_number || !data.start_date || !data.total_price || !data.currency) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Send data to Laravel backend
    const res = await fetch('http://localhost:8010/api/v1/bookings', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`,'Content-Type': 'application/json', Accept: "application/json", },
      body: JSON.stringify(data),
    });
   

    const result = await res.json();

    if (!res.ok) {
      return NextResponse.json({ error: result.message || 'Failed to create booking' }, { status: res.status });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    console.error('Booking POST error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}


