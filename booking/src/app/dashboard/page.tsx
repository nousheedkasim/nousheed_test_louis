"use client"; // required for shadcn interactive components
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardContent, CardTitle} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RecentBookingTable } from "@/fragments/RecentBookingTable";
import { SimpleChart } from "@/fragments/SimpleChart";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("auth_token"); // check token
    if (!token) {
      router.push("/login"); // redirect if not logged in
    }
  }, [router]);

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  const [recentBookings, setRecentBookings] = useState([]);
  const [chartLabels, setChartLabels] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loadingOverview, setLoadingOverview] = useState(true);
  const [loadingBookings, setLoadingBookings] = useState(true);


  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) return;

    const fetchOverview = async () => {
      try {
        setLoadingOverview(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/overview`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        if (!res.ok) {
          const message = `Failed to fetch overview: ${res.status} ${res.statusText}`;
          console.error(message);

          setError(message);
          setOverview({
            total_bookings: 0,
            pending_bookings: 0,
            active_bookings: 0,
            cancelled_bookings: 0,
          });

          return;
        }

        const data = await res.json();
        setOverview(data);
      } catch (err) {
        console.error("Failed to fetch overview:", err);
        setError("Failed to load overview.");
      } finally {
        setLoadingOverview(false);
      }
    };

    const fetchRecentBookings = async () => {
      try {
        setLoadingBookings(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/recent`, // Update the endpoint for recent bookings
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        if (!res.ok) {
          const message = `Failed to fetch recent bookings: ${res.status} ${res.statusText}`;
          console.error(message);
          setError(message);
          setRecentBookings([]);
          return;
        }

        const data = await res.json();
        setRecentBookings(data); // Assume response is an array of bookings
      } catch (err) {
        console.error("Failed to fetch recent bookings:", err);
        setError("Failed to load recent bookings.");
        setRecentBookings([]);
      } finally {
        setLoadingBookings(false);
      }
    };



const fetchChartData = async () => {
      try {
       // setLoadingChart(true);


        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/chart`, // Update the endpoint for recent bookings
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        if (!res.ok) {
          const message = `Failed to fetch chart data: ${res.status} ${res.statusText}`;
          console.error(message);
          setError(message);
         setChartLabels([]);
        setChartData([]);
          return;
        }

        const data = await res.json();
        setChartLabels(data.labels);
        setChartData(data.data);
        //const chartLabels = data.labels;
        //const chartData = data.data;
      }
      catch (err) {
        console.error("Failed to fetch recent bookings:", err);
        setError("Failed to load recent bookings.");
        setChartLabels([]);
        setChartData([]);
      } finally {
        //setLoadingBookings(false);
      }
    };



  //  const res = await  fetch('/api/sales-data')
  // .then(response => response.json())
  // .then(data => {
  //   const chartLabels = data.labels;
  //   const chartData = data.data;

  //   // Create a chart using Chart.js
  //   const ctx = document.getElementById('myChart').getContext('2d');
  //   const myChart = new Chart(ctx, {
  //     type: 'line',  // or 'bar', depending on the chart type
  //     data: {
  //       labels: chartLabels,
  //       datasets: [{
  //         label: 'Sales Data',
  //         data: chartData,
  //         borderColor: 'rgba(75, 192, 192, 1)',
  //         borderWidth: 1,
  //         fill: false
  //       }]
  //     },
  //     options: {
  //       responsive: true,
  //       scales: {
  //         y: {
  //           beginAtZero: true
  //         }
  //       }
  //     }
  //   });
  // });






    fetchOverview();
    fetchRecentBookings();
    fetchChartData();
  }, []); // Empty dependency array to fetch data on mount




  // const recentBookings = [
  //   { id: "#1001", customer: "John Doe", status: "Pending", amount: "$120.00" },
  //   { id: "#1002", customer: "Jane Smith", status: "Confirmed", amount: "$250.00" },
  //   { id: "#1003", customer: "Mike Johnson", status: "Cancelled", amount: "$0.00" },
  //   { id: "#1004", customer: "Alice Brown", status: "Confirmed", amount: "$300.00" },
  // ];

  //const chartLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  //const chartData = [12, 19, 15, 22, 18, 28];
  const chartColor = "#f43f5e"; // Tailwind rose-500

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </header>

      {/* Main card with 4 subcards */}
      <Card className="mb-6 p-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 text-center bg-blue-50">
              <CardTitle>Total</CardTitle>
              <p className="text-2xl font-bold">{overview?.total_bookings ?? 0}</p>
            </Card>
            <Card className="p-4 text-center bg-yellow-50">
              <CardTitle>Pending</CardTitle>
              <p className="text-2xl font-bold">{overview?.pending_bookings ?? 0}</p>
            </Card>
            <Card className="p-4 text-center bg-green-50">
              <CardTitle>Confirmed</CardTitle>
              <p className="text-2xl font-bold">{overview?.active_bookings ?? 0}</p>
            </Card>
            <Card className="p-4 text-center bg-red-50">
              <CardTitle>Cancelled</CardTitle>
              <p className="text-2xl font-bold">{overview?.cancelled_bookings ?? 0}</p>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Two horizontal cards below */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentBookingTable bookings={recentBookings} />
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleChart
            labels={chartLabels}
            data={chartData}
            color={chartColor}
          />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
