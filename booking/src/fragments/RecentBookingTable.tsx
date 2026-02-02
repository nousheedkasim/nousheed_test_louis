"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Booking {
  id: string;
  customer: string;
  status: string;
  amount: string;
}

interface RecentBookingTableProps {
  bookings: Booking[];
}

export function RecentBookingTable({ bookings }: RecentBookingTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Booking ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bookings.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell>{booking.reference_number}</TableCell>
            <TableCell>{booking.tenant && booking.tenant.name ? booking.tenant.name : 'No Tenant'}</TableCell>
            <TableCell className="capitalize">{booking.status}</TableCell>
            <TableCell className="font-bold">{booking.total_price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
