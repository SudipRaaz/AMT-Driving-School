"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { getRecaptchaToken } from "@/lib/recaptcha-client";

const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  packageId: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  licenseType: z.enum(["Learner", "Intermediate", "Full"]),
  carType: z.enum(["Automatic", "Manual"]),
  notes: z.string().optional(),
});

const enquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(5),
});

type Pkg = { id: string; title: string };

export function BookingForms({
  packages,
  defaultPackageId,
}: {
  packages: Pkg[];
  defaultPackageId?: string;
}) {
  const [bookingOk, setBookingOk] = useState(false);
  const [enquiryOk, setEnquiryOk] = useState(false);

  const bookingForm = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      packageId: defaultPackageId ?? packages[0]?.id ?? "",
      licenseType: "Learner",
      carType: "Automatic",
    },
  });

  const enquiryForm = useForm<z.infer<typeof enquirySchema>>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {},
  });

  async function submitBooking(values: z.infer<typeof bookingSchema>) {
    const token = await getRecaptchaToken("booking");
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, recaptchaToken: token }),
    });
    if (!res.ok) {
      toast.error("Could not submit booking. Check the form and try again.");
      return;
    }
    toast.success("Booking received — we will confirm shortly.");
    setBookingOk(true);
    bookingForm.reset();
  }

  async function submitEnquiry(values: z.infer<typeof enquirySchema>) {
    const token = await getRecaptchaToken("enquiry");
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, source: "enquiry", recaptchaToken: token }),
    });
    if (!res.ok) {
      toast.error("Could not send enquiry.");
      return;
    }
    toast.success("Enquiry sent — we will reply soon.");
    setEnquiryOk(true);
    enquiryForm.reset();
  }

  return (
    <Tabs defaultValue="book" className="w-full max-w-xl mx-auto">
      <TabsList className="grid w-full grid-cols-2 bg-card border border-border">
        <TabsTrigger value="book">Book a Lesson</TabsTrigger>
        <TabsTrigger value="enquiry">Send Enquiry</TabsTrigger>
      </TabsList>
      <TabsContent value="book" className="mt-8">
        {bookingOk ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            Thank you — your booking request has been received.
          </p>
        ) : (
          <Form {...bookingForm}>
            <form
              onSubmit={bookingForm.handleSubmit(submitBooking)}
              className="space-y-4"
            >
              <FormField
                control={bookingForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={bookingForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={bookingForm.control}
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
                control={bookingForm.control}
                name="packageId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred package</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select package" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {packages.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={bookingForm.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={bookingForm.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred time</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={bookingForm.control}
                name="licenseType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Licence type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Learner">Learner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Full">Full</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={bookingForm.control}
                name="carType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Car type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Automatic">Automatic</SelectItem>
                        <SelectItem value="Manual">Manual</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={bookingForm.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground"
              >
                Submit booking
              </Button>
            </form>
          </Form>
        )}
      </TabsContent>
      <TabsContent value="enquiry" className="mt-8">
        {enquiryOk ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            Thank you — your enquiry has been sent.
          </p>
        ) : (
          <Form {...enquiryForm}>
            <form
              onSubmit={enquiryForm.handleSubmit(submitEnquiry)}
              className="space-y-4"
            >
              <FormField
                control={enquiryForm.control}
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
                control={enquiryForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={enquiryForm.control}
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
                control={enquiryForm.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground"
              >
                Send enquiry
              </Button>
            </form>
          </Form>
        )}
      </TabsContent>
    </Tabs>
  );
}
