"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { TiptapEditor } from "@/components/admin/tiptap-editor";
import { upsertTipAction, deleteTip } from "@/app/admin/actions";
import { toast } from "sonner";

type Tip = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  readTime: string;
  isPublished: boolean;
};

export function TipsManager({ tips }: { tips: Tip[] }) {
  const [editing, setEditing] = useState<Tip | null>(null);
  const [creating, setCreating] = useState(false);

  const empty: Omit<Tip, "id"> = {
    title: "",
    slug: "",
    excerpt: "",
    content: "<p></p>",
    readTime: "5 min read",
    isPublished: true,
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
        New article
      </Button>

      {(creating || editing) && editing && (
        <div className="border border-border rounded-lg p-6 bg-card space-y-4 max-w-3xl">
          <h2 className="font-semibold text-primary">
            {editing.id ? "Edit article" : "New article"}
          </h2>
          <div className="grid gap-2">
            <Label>Title</Label>
            <Input
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Slug (URL)</Label>
            <Input
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Excerpt</Label>
            <Textarea
              rows={2}
              value={editing.excerpt}
              onChange={(e) =>
                setEditing({ ...editing, excerpt: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label>Read time</Label>
            <Input
              value={editing.readTime}
              onChange={(e) =>
                setEditing({ ...editing, readTime: e.target.value })
              }
            />
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={editing.isPublished}
              onCheckedChange={(c) => setEditing({ ...editing, isPublished: c })}
            />
            <Label>Published</Label>
          </div>
          <div className="grid gap-2">
            <Label>Content</Label>
            <TiptapEditor
              key={editing.id || "new"}
              content={editing.content}
              onChange={(html) => setEditing({ ...editing, content: html })}
            />
          </div>
          <div className="flex gap-2">
            <Button
              className="bg-primary text-primary-foreground"
              onClick={async () => {
                try {
                  await upsertTipAction({
                    id: editing.id || undefined,
                    title: editing.title,
                    slug: editing.slug,
                    excerpt: editing.excerpt,
                    content: editing.content,
                    readTime: editing.readTime,
                    isPublished: editing.isPublished,
                  });
                  toast.success("Saved.");
                  setCreating(false);
                  setEditing(null);
                  window.location.reload();
                } catch {
                  toast.error("Save failed (check slug is unique).");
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
        {tips.map((t) => (
          <li
            key={t.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-border rounded-lg p-4 bg-card"
          >
            <div>
              <p className="font-semibold">{t.title}</p>
              <p className="text-sm text-muted-foreground">/{t.slug}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(t)}>
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={async () => {
                  if (confirm("Delete article?")) {
                    await deleteTip(t.id);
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
