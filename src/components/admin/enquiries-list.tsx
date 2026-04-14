"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  markEnquiryRead,
  markEnquiryResponded,
  sendEnquiryReply,
} from "@/app/admin/actions";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

type Enquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  source: string;
  isRead: boolean;
  responded: boolean;
  createdAt: Date;
};

export function EnquiriesList({ enquiries }: { enquiries: Enquiry[] }) {
  const [reply, setReply] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  async function replyTo(id: string) {
    try {
      await sendEnquiryReply(id, reply);
      toast.success("Reply sent.");
      setReply("");
      setOpenId(null);
    } catch {
      toast.error("Could not send — add customer email or use phone.");
    }
  }

  return (
    <div className="rounded-md border border-border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead>From</TableHead>
            <TableHead>Message</TableHead>
            <TableHead>Flags</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {enquiries.map((e) => (
            <TableRow key={e.id} className="border-border align-top">
              <TableCell className="max-w-[180px]">
                <div className="font-medium">{e.name}</div>
                <div className="text-xs text-muted-foreground break-all">
                  {e.email ?? "—"}
                </div>
                {e.phone && (
                  <div className="text-xs text-muted-foreground">{e.phone}</div>
                )}
                <div className="text-xs mt-1 text-primary">{e.source}</div>
              </TableCell>
              <TableCell className="max-w-md text-sm text-muted-foreground whitespace-pre-wrap">
                {e.message}
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                  {!e.isRead && <Badge variant="secondary">New</Badge>}
                  {e.responded && <Badge className="bg-primary/20">Responded</Badge>}
                </div>
              </TableCell>
              <TableCell className="space-y-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => markEnquiryRead(e.id, !e.isRead)}
                >
                  {e.isRead ? "Mark unread" : "Mark read"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => markEnquiryResponded(e.id, !e.responded)}
                >
                  Toggle responded
                </Button>
                <Dialog
                  open={openId === e.id}
                  onOpenChange={(o) => setOpenId(o ? e.id : null)}
                >
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-primary text-primary-foreground">
                      Reply by email
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Email reply to {e.name}</DialogTitle>
                    </DialogHeader>
                    {!e.email ? (
                      <p className="text-sm text-muted-foreground">
                        No email on file for this enquiry.
                      </p>
                    ) : (
                      <>
                        <Textarea
                          rows={6}
                          value={reply}
                          onChange={(ev) => setReply(ev.target.value)}
                          placeholder="Your reply…"
                        />
                        <Button
                          className="mt-2 bg-primary text-primary-foreground"
                          onClick={() => replyTo(e.id)}
                        >
                          Send
                        </Button>
                      </>
                    )}
                  </DialogContent>
                </Dialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
