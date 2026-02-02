"use client";

//import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function BookingView() {
  const router = useRouter();
   const params = useParams(); // { id: "50" }
  const { id } = params;

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [token, setAuthToken] = useState("");
const [deleting, setDeleting] = useState(false);

  // useEffect(() => {
  //   const token = localStorage.getItem("auth_token"); // Or wherever you store the token
  //   setAuthToken(token);
  // }, []);

  useEffect(() => {
    const token = localStorage.getItem("auth_token"); // check token
    if (!token) {
      router.push("/login"); // redirect if not logged in
    }else{
       setAuthToken(token);
    }
  }, [router]);



//console.log(id);
console.log(token);

   useEffect(() => {
  if (!id || !token) return;

  const fetchBooking = async () => {
    try {
      const res = await fetch(
        `http://localhost:8010/api/v1/bookings/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert('Failed to load booking');
        return;
      }

      setBooking(data);
    } catch (err) {
      console.error(err);
      alert('Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  fetchBooking();
}, [id, token]); // ✅ include token


   const handleEdit = () => {
    const confirmed = window.confirm(
      "You wnat to Edit"
    );

    if (!confirmed) return;
    toast.success("Opening booking editor...");
    router.push(`/bookings/${id}/edit`);
  };


  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this booking? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      const res = await fetch(
        `http://localhost:8010/api/v1/bookings/${id}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error();

      toast.success("Booking deleted successfully");
      router.push("/bookings");
    } catch {
      toast.error("Failed to delete booking");
      setDeleting(false);
    }
  };



  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  return (
    <>
    <div className="p-4">
      <h1 className="text-2xl font-bold">Booking Details</h1>
      <p className="mt-2"><strong>Reference Number:</strong> {booking.reference_number}</p>
      <p className="mt-2"><strong>Customer:</strong> {booking.customer}</p>
      <p className="mt-2"><strong>Date:</strong> {new Date(booking.start_date).toLocaleDateString()}</p>
      <p className="mt-2"><strong>Status:</strong> {booking.status || 'N/A'}</p>
      <p className="mt-2"><strong>Total Price:</strong> {booking.total_price} {booking.currency}</p>

      
    </div>




    <div className="mt-6 flex gap-4">
    <button
      onClick={handleEdit}
      className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
    >
      Edit Booking
    </button>

    <button
      onClick={handleDelete}
      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
    >
      Delete Booking
    </button>
  </div>
  </>

  );
}
