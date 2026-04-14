"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { upsertPackageAction, deletePackage } from "@/app/admin/actions";
import { toast } from "sonner";

type Pkg = {
  id: string;
  title: string;
  duration: string;
  price: string;
  description: string;
  badge: string | null;
  isActive: boolean;
  order: number;
};

export function PackagesManager({ packages }: { packages: Pkg[] }) {
  const [editing, setEditing] = useState<Pkg | null>(null);
  const [creating, setCreating] = useState(false);

  const empty: Omit<Pkg, "id"> = {
    title: "",
    duration: "",
    price: "",
    description: "",
    badge: null,
    isActive: true,
    order: packages.length + 1,
  };

  return (
    <div className="space-y-8">
      <Button
        className="bg-primary text-primary-foreground"
        onClick={() => {
          setCreating(true);
          setEditing({ id: "", ...empty });
        }}
      >
        Add package
      </Button>

      {(creating || editing) && editing && (
        <div className="border border-border rounded-lg p-6 bg-card space-y-4 max-w-xl">
          <h2 className="font-semibold text-primary">
            {editing.id ? "Edit package" : "New package"}
          </h2>
          <div className="grid gap-2">
            <Label>Title</Label>
            <Input
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Duration</Label>
            <Input
              value={editing.duration}
              onChange={(e) =>
                setEditing({ ...editing, duration: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label>Price</Label>
            <Input
              value={editing.price}
              onChange={(e) => setEditing({ ...editing, price: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Description</Label>
            <Textarea
              rows={3}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label>Badge (e.g. Most Popular)</Label>
            <Input
              value={editing.badge ?? ""}
              onChange={(e) =>
                setEditing({ ...editing, badge: e.target.value || null })
              }
            />
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={editing.isActive}
              onCheckedChange={(c) => setEditing({ ...editing, isActive: c })}
            />
            <Label>Active</Label>
          </div>
          <div className="grid gap-2">
            <Label>Sort order</Label>
            <Input
              type="number"
              value={editing.order}
              onChange={(e) =>
                setEditing({ ...editing, order: Number(e.target.value) })
              }
            />
          </div>
          <div className="flex gap-2">
            <Button
              className="bg-primary text-primary-foreground"
              onClick={async () => {
                try {
                  await upsertPackageAction({
                    id: editing.id || undefined,
                    title: editing.title,
                    duration: editing.duration,
                    price: editing.price,
                    description: editing.description,
                    badge: editing.badge,
                    isActive: editing.isActive,
                    order: editing.order,
                  });
                  toast.success("Saved.");
                  setCreating(false);
                  setEditing(null);
                  window.location.reload();
                } catch {
                  toast.error("Save failed.");
                }
              }}
            >
              Save
            </Button>
            <Button variant="ghost" onClick={() => { setCreating(false); setEditing(null); }}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      <ul className="space-y-4">
        {packages.map((p) => (
          <li
            key={p.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-border rounded-lg p-4 bg-card"
          >
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-muted-foreground">
                {p.duration} · {p.price}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(p)}>
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={async () => {
                  if (confirm("Delete package?")) {
                    await deletePackage(p.id);
                    toast.success("Deleted.");
                    window.location.reload();
                  }
                }}
              >
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
