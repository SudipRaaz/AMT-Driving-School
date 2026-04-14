"use client";

import { BookingStatus } from "@prisma/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateBookingStatus } from "@/app/admin/actions";
import { toast } from "sonner";

type Row = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  status: BookingStatus;
  package: { title: string } | null;
};

export function BookingsTable({ bookings }: { bookings: Row[] }) {
  async function onStatus(id: string, status: BookingStatus) {
    try {
      await updateBookingStatus(id, status);
      toast.success("Status updated — customer notified by email.");
    } catch {
      toast.error("Could not update status.");
    }
  }

  return (
    <div className="rounded-md border border-border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead>Name</TableHead>
            <TableHead>Package</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((b) => (
            <TableRow key={b.id} className="border-border">
              <TableCell>
                <div className="font-medium">{b.name}</div>
                <div className="text-xs text-muted-foreground">{b.email}</div>
              </TableCell>
              <TableCell>{b.package?.title ?? "—"}</TableCell>
              <TableCell>
                {new Date(b.date).toLocaleDateString("en-AU")}
              </TableCell>
              <TableCell>{b.time}</TableCell>
              <TableCell>
                <Select
                  value={b.status}
                  onValueChange={(v) => onStatus(b.id, v as BookingStatus)}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      ["Pending", "Confirmed", "Completed", "Cancelled"] as const
                    ).map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
