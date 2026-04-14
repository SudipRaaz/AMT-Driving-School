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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { updateReview, deleteReview } from "@/app/admin/actions";
import { toast } from "sonner";

type Review = {
  id: string;
  name: string;
  suburb: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  isVisible: boolean;
  createdAt: Date;
};

export function ReviewsAdminTable({ reviews }: { reviews: Review[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  async function save(id: string) {
    try {
      await updateReview(id, { comment, rating });
      toast.success("Saved.");
      setEditing(null);
    } catch {
      toast.error("Could not save.");
    }
  }

  return (
    <div className="rounded-md border border-border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead>Author</TableHead>
            <TableHead>Content</TableHead>
            <TableHead>Approved</TableHead>
            <TableHead>Visible</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reviews.map((r) => (
            <TableRow key={r.id} className="border-border align-top">
              <TableCell>
                {r.name}
                <div className="text-xs text-muted-foreground">{r.suburb}</div>
              </TableCell>
              <TableCell className="max-w-md">
                {editing === r.id ? (
                  <div className="space-y-2">
                    <Input
                      type="number"
                      min={1}
                      max={5}
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                    />
                    <Textarea
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                    <Button size="sm" onClick={() => save(r.id)}>
                      Save
                    </Button>
                  </div>
                ) : (
                  <span className="text-sm whitespace-pre-wrap">{r.comment}</span>
                )}
              </TableCell>
              <TableCell>
                <Switch
                  checked={r.isApproved}
                  onCheckedChange={async (c) => {
                    await updateReview(r.id, { isApproved: c });
                  }}
                />
              </TableCell>
              <TableCell>
                <Switch
                  checked={r.isVisible}
                  onCheckedChange={async (c) => {
                    await updateReview(r.id, { isVisible: c });
                  }}
                />
              </TableCell>
              <TableCell className="space-y-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditing(r.id);
                    setComment(r.comment);
                    setRating(r.rating);
                  }}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={async () => {
                    if (confirm("Delete this review?")) {
                      await deleteReview(r.id);
                      toast.success("Deleted.");
                    }
                  }}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
