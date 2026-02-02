"use client"
import { useEffect, useState } from "react";
import { DataTable } from "@/fragments/DataTable";
import { useRouter } from "next/navigation";
import { Eye } from "lucide-react"; 



export default function Page() {
  const router = useRouter();


  useEffect(() => {
    const token = localStorage.getItem("auth_token"); // check token
    if (!token) {
      router.push("/login"); // redirect if not logged in
    }
  }, [router]);






const columns = [
  { key: "reference_number", label: "Ref", sortable: true, searchable: true },
  { key: "customer", label: "Customer", sortable: true, searchable: true },
  { key: "start_date", label: "Date", sortable: true, searchable: true },
  { key: "status", label: "Status", sortable: true, searchable: true },
  { key: "total_price", label: "Amount", sortable: true, searchable: true },
   {
  key: "actions",
  label: "Actions",
  render: (_: any, row: any) => (
    <button
      onClick={() => {
        console.log('Row ID:', row.id);  // Log the ID
        router.push(`/bookings/${row.id}`);  // Navigate to the view page
      }}
      className="text-blue-500 hover:text-blue-700"
    >
      <Eye size={18} />
    </button>
  ),
}
];


  const goToAddPage = (resource) => {
    router.push(`/${resource}/add`);
  };

  return (
    
     <>

     
       

        {/* Main Content */}
        <main className="flex-1 p-4">
         <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg">Dynamic Users Table (Dummy Data)</h2>
            <button
              onClick={() => goToAddPage('bookings')}
              className="p-1 rounded outline-2 outline-offset-2 outline-solid text-sm"
            >
              New Booking
            </button>
          </div>
          <DataTable apiEndpoint={'/api/v1/bookings'} columns={columns} />
        </main>
      

      
    </>
  );
}
