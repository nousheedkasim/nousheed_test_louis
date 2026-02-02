"use client";

import * as React from "react";
import { useState, useEffect, useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { DatePicker } from "@/components/ui/datepicker";
import { Loader2 } from "lucide-react";

import { useRouter } from "next/navigation";



interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  apiEndpoint?: string; // optional for real server
  columns: Column[];
  data?: any[]; // dummy data for testing
  pageSizeOptions?: number[];
  statusOptions?: string[];
}

export function DataTable({
  apiEndpoint,
  columns,
  data: dummyData,
  pageSizeOptions = [5, 10, 20],
  statusOptions = ["active", "inactive", "pending"],
}: DataTableProps) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState(columns[0]?.key || "");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [statusFilter, setStatusFilter] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [total, setTotal] = useState(0);






  



  // Server-side fetch or dummy data
  useEffect(() => {
     const token = localStorage.getItem("auth_token"); // check token
    const fetchData = async () => {
      setLoading(true);

      if (dummyData) {
        // Client-side filtering/pagination for testing
        let filtered = [...dummyData];

        if (search) {
          filtered = filtered.filter((row) =>
            columns.some((col) =>
              String(row[col.key]).toLowerCase().includes(search.toLowerCase())
            )
          );
        }

        if (statusFilter) {
          filtered = filtered.filter((row) => row.status === statusFilter);
        }

        if (startDate) {
          console.log("Filtering from:", startDate);
          filtered = filtered.filter((row) => new Date(row.createdAt) >= startDate);
        }

        if (endDate) {
          filtered = filtered.filter((row) => new Date(row.createdAt) <= endDate);
        }

        if (sortBy) {
          filtered.sort((a, b) => {
            const aVal = a[sortBy];
            const bVal = b[sortBy];

            if (aVal == null) return 1;
            if (bVal == null) return -1;

            if (typeof aVal === "string") {
              return sortOrder === "asc"
                ? aVal.localeCompare(bVal)
                : bVal.localeCompare(aVal);
            } else {
              return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
            }
          });
        }

        const totalCount = filtered.length;
        const start = (page - 1) * pageSize;
        const paginated = filtered.slice(start, start + pageSize);

        setData(paginated);
        setTotal(totalCount);
      } else if (apiEndpoint) {
        // Server-side fetch (unchanged)
        const params = new URLSearchParams({
          page: page.toString(),
          pageSize: pageSize.toString(),
          search,
          sortBy,
          sortOrder,
          status: statusFilter,
          startDate: startDate ? format(startDate, "yyyy-MM-dd") : "",
          endDate: endDate ? format(endDate, "yyyy-MM-dd") : "",
        });

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${apiEndpoint}?${params}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
        const json = await res.json();
        setData(json.data);
        setTotal(json.total);
      }

      setLoading(false);
    };

    fetchData();
  }, [
    dummyData,
    apiEndpoint,
    page,
    pageSize,
    search,
    sortBy,
    sortOrder,
    statusFilter,
    startDate,
    endDate,
    columns,
  ]);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div>
      {/* Filters */}
      <div className="flex gap-4 mb-4 flex-wrap">
        <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />

        {statusOptions.length > 0 && (
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="-1">All</SelectItem>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <DatePicker placeholder="Start Date" selected={startDate} onChange={(date) => {
    console.log("Start Date Changed:", date);
    setStartDate(date);
  }} />
        <DatePicker placeholder="End Date" selected={endDate} onChange={setEndDate} />

        <Button onClick={() => setPage(1)}>Apply Filters</Button>
      </div>

      {/* Table */}
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={col.key}
                onClick={() => col.sortable && handleSort(col.key)}
                className={col.sortable ? "cursor-pointer select-none" : ""}
              >
                {col.label}
                {col.sortable && sortBy === col.key && (sortOrder === "asc" ? " ↑" : " ↓")}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-10">
                <Loader2 className="animate-spin mx-auto" />
              </TableCell>
            </TableRow>
          ) : data.length ? (
            data.map((row, idx) => (
              <TableRow key={idx}>
                {columns.map((col) => (
                  <TableCell key={col.key}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-10">
                No data found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <span>
          Page {page} of {totalPages} | Total: {total}
        </span>
        <div className="flex gap-2">
          <Button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Prev
          </Button>
          <Button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </Button>
          <Select value={pageSize.toString()} onValueChange={(val) => setPageSize(Number(val))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size} / page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
