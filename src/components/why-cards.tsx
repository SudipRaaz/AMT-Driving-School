"use client";

import { motion } from "framer-motion";
import { Award, CalendarClock, Car, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const items = [
  {
    icon: ShieldCheck,
    title: "Licensed Instructors",
    desc: "Qualified, professional, and focused on your safety.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    desc: "Lessons that fit around work, school, and life.",
  },
  {
    icon: Award,
    title: "High Pass Rate",
    desc: "Structured preparation so you feel ready on test day.",
  },
  {
    icon: Car,
    title: "Automatic & Manual",
    desc: "Choose the transmission that matches your goals.",
  },
];

export function WhyCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
        >
          <Card className="border-border bg-card h-full">
            <CardContent className="p-6 text-center">
              <item.icon className="h-10 w-10 mx-auto text-primary mb-4" />
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
