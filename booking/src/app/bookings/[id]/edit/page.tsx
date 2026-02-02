'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import BookingForm from '@/fragments/BookingForm';

type BookingFormData = {
  reference_number: string;
  start_date: string;
  end_date: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | '';
  total_price: number;
  currency: string;
  notes?: string;
};

export default function EditBookingPage() {
  
  const { id } = useParams();
  const router = useRouter();
  //const [initialData, setInitialData] = useState(...)
  const [initialData, setInitialData] = useState<BookingFormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [token, setAuthToken] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("auth_token"); // check token
    if (!token) {
      router.push("/login"); // redirect if not logged in
    }else{
       setAuthToken(token);
    }
  }, [router]);

  useEffect(() => {
    if (id && token) {
    const fetchBooking = async () => {
      try {
        const res = await fetch(`http://localhost:8010/api/v1/bookings/${id}`,{
        method: "GET", // Default is GET, but you can specify it if you want
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,  // Pass the Sanctum token here
        },
      });
        const data = await res.json();

        if (!res.ok) {
          alert('Failed to load booking');
          return;
        }

        setInitialData(data);
      } catch (err) {
        console.error(err);
        alert('Unexpected error');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }
  }, [id, token]);

  const handleUpdate = async (data: BookingFormData) => {
  try {
    const res = await fetch(`http://localhost:8010/api/v1/bookings/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'Accept': 'application/json'
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json(); // error responses usually HAVE JSON
      alert('Failed to update booking: ' + error.error);
      return;
    }

    alert('Booking updated successfully!');
    router.push('/bookings');
  } catch (err) {
    console.error(err);
    alert('Unexpected error occurred.');
  }
};


  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <main className="flex-1 p-3 bg-gray-50 min-h-screen">
      <div className="mb-3">
        <h1 className="text-xl font-bold text-gray-900">Edit Booking</h1>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        {initialData && (
          <BookingForm
            initialData={initialData}
            onSubmit={handleUpdate}
          />
        )}
      </div>
    </main>
  );
}



// import BookingForm from '@/fragments/BookingForm';

// export default function EditBookingPage({ booking }) {
//   const handleEdit = async (data) => {
//     const res = await fetch(`/api/bookings/${booking.id}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data),
//     });
//     const result = await res.json();
//     console.log('Booking updated:', result);
//   };

//   return <BookingForm initialData={booking} onSubmit={handleEdit} />;
// }
