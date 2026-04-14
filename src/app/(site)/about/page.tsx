import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck, HeartHandshake, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet AMK Driving School — Kilkenny, Adelaide.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700] text-center mb-6">
        About AMK Driving School
      </h1>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 leading-relaxed">
        AMK Driving School is a Kilkenny-based driving school serving Adelaide&apos;s
        inner north-west. We focus on calm, structured lessons that build real
        confidence — whether you are starting from scratch, preparing for your VORT,
        or returning to driving after time away.
      </p>

      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
            <HeartHandshake className="h-6 w-6" />
            Our mission
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            To help every student drive safely and confidently on South Australian
            roads — with clear teaching, honest feedback, and respect for your pace.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
            <Shield className="h-6 w-6" />
            Our values
          </h2>
          <ul className="text-muted-foreground space-y-2 list-disc pl-5">
            <li>Safety first in every lesson</li>
            <li>Patience and professionalism</li>
            <li>Local knowledge of test routes and conditions</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center mb-10">Your instructor</h2>
      <Card className="max-w-xl mx-auto border-border bg-card mb-20">
        <div className="h-48 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center text-muted-foreground text-sm">
          Photo placeholder
        </div>
        <CardContent className="p-8">
          <h3 className="text-lg font-semibold text-foreground">Lead Instructor</h3>
          <p className="text-sm text-primary mt-1">AMK Driving School</p>
          <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
            Experienced with learners, overseas licence conversions, and VORT
            preparation across Adelaide. Lessons are tailored to your goals — from
            basic control to complex traffic scenarios.
          </p>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold text-center mb-8">Accreditations</h2>
      <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {[
          { title: "DPTI Approved", desc: "Delivering training in line with SA requirements." },
          { title: "Police Clearance", desc: "Current clearance for your peace of mind." },
          { title: "First Aid Certified", desc: "Prepared for the unexpected on every lesson." },
        ].map((a) => (
          <Card key={a.title} className="border-border bg-[#111] text-center p-6">
            <BadgeCheck className="h-10 w-10 mx-auto text-primary mb-3" />
            <h3 className="font-semibold text-foreground">{a.title}</h3>
            <p className="text-xs text-muted-foreground mt-2">{a.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
