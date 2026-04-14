"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { getRecaptchaToken } from "@/lib/recaptcha-client";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().optional(),
  message: z.string().min(5),
}).refine(
  (data) => !data.email?.trim() || z.string().email().safeParse(data.email).success,
  { message: "Invalid email", path: ["email"] }
);

export function ContactForm() {
  const [ok, setOk] = useState(false);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  async function onSubmit(values: z.infer<typeof schema>) {
    const token = await getRecaptchaToken("contact");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name,
        phone: values.phone,
        email: values.email?.trim() || undefined,
        message: values.message,
        recaptchaToken: token,
      }),
    });
    if (!res.ok) {
      toast.error("Could not send message.");
      return;
    }
    toast.success("Message sent.");
    setOk(true);
    form.reset();
  }

  if (ok) {
    return (
      <p className="text-sm text-muted-foreground">
        Thanks — we&apos;ll get back to you shortly.
      </p>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email (optional)</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full bg-primary text-primary-foreground">
          Send message
        </Button>
      </form>
    </Form>
  );
}
