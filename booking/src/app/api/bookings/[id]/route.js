// app/api/bookings/[id]/route.js

import { NextResponse } from 'next/server';

export async function GET({ params }) {
  const { id } = params; // Extract the booking ID from the URL

  try {
    // Make sure the endpoint URL is correct and accessible from your server
    const res = await fetch(`http://localhost:8010/api/v1/bookings/${id}`);
    const data = await res.json();

    if (!data) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ error: "Failed to fetch booking details." }, { status: 500 });
  }
}
