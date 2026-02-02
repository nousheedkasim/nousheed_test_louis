"use client"
import { useEffect, useState } from 'react';
import  BookingForm  from "@/fragments/BookingForm";
import { useRouter } from "next/navigation";
//E:\louis\booking\src\fragments\BookingForm.tsx

export default function Page() {
  const router = useRouter();

  // const handleAdd_1 = async (data: BookingFormData) => {
  //   try {
  //     const res = await fetch('/api/bookings', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify(data),
  //     });

  //     const result = await res.json();

  //     if (!res.ok) {
  //       console.error('Error creating booking:', result.error);
  //       alert('Failed to create booking: ' + result.error);
  //       return;
  //     }

  //     console.log('Booking added:', result);
  //     alert('Booking successfully created!');
  //   } catch (err) {
  //     console.error('Unexpected error:', err);
  //     alert('Unexpected error occurred.');
  //   }
  // };
  const [token, setAuthToken] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("auth_token"); // check token
    if (!token) {
      router.push("/login"); // redirect if not logged in
    }else{
       setAuthToken(token);
    }
  }, [router]);



  const handleAdd = async (data: BookingFormData) => {
  try {
    const res = await fetch(`http://localhost:8010/api/v1/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'Accept': 'application/json'
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json(); // error responses usually HAVE JSON
      alert('Failed to create booking: ' + error.error);
      return;
    }

    alert('Booking Created successfully!');
    router.push('/bookings');
  } catch (err) {
    console.error(err);
    alert('Unexpected error occurred.');
  }
};


  return (
    
     <>

     
       

        {/* Main Content */}
        <main className="flex-1 p-3 bg-gray-50 min-h-screen">
        {/* Heading */}
        <div className="mb-3">
          <h1 className="text-xl font-bold text-gray-900">Create New Booking</h1>
          
        </div>

        {/* Booking Form */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <BookingForm onSubmit={handleAdd} />
        </div>
      </main>
      

      
    </>
  );
}
