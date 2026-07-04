"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const bookingTypes = [
  { id: "dinner", label: "Dinner", hours: "Restaurant open daily from 11:00 AM" },
  { id: "prawning", label: "Prawning Session", hours: "Mon–Thu 2:00 PM–1:00 AM · Fri–Sun 12:00 PM–1:00 AM" },
  { id: "farm-tour", label: "Farm Tour", hours: "Farm tours available during operating hours" },
  { id: "private-event", label: "Private Event", hours: "Contact us for available dates" },
] as const;

function Field({ label, ...props }: { label: string } & React.ComponentProps<"input">) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-forest-dark">{label}</label>
      <Input {...props} />
    </div>
  );
}

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="flex flex-col items-center text-center gap-4 py-16"
      >
        <CheckCircle2 className="size-14 text-forest-deep" />
        <h3 className="font-heading text-2xl text-forest-dark">Request Sent!</h3>
        <p className="text-forest-dark/70 max-w-md">
          Thanks for reaching out — our team will confirm your booking shortly. For urgent
          requests, message us directly on WhatsApp.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Book Another
        </Button>
      </motion.div>
    );
  }

  return (
    <Tabs defaultValue="dinner">
      <TabsList className="w-full sm:w-fit flex-wrap h-auto mb-8">
        {bookingTypes.map((t) => (
          <TabsTrigger key={t.id} value={t.id}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {bookingTypes.map((t) => (
        <TabsContent key={t.id} value={t.id}>
          <AnimatePresence mode="wait">
            <motion.form
              key={t.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 max-w-xl"
            >
              <p className="text-sm text-terracotta">{t.hours}</p>
              <Field label="Name" required placeholder="Your name" />
              <Field label="Phone" required placeholder="e.g. 012-345 6789" />

              {t.id === "dinner" && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Date" type="date" required />
                    <Field label="Time" type="time" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Party Size" type="number" min={1} required placeholder="e.g. 4" />
                    <Field label="Indoor / Outdoor Preference" placeholder="Outdoor" />
                  </div>
                </>
              )}

              {t.id === "prawning" && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Date" type="date" required />
                    <Field label="Preferred Time" type="time" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Number of Rods" type="number" min={1} placeholder="e.g. 2" />
                    <Field label="Experience Level" placeholder="Beginner / Experienced" />
                  </div>
                </>
              )}

              {t.id === "farm-tour" && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Date" type="date" required />
                    <Field label="Group Size" type="number" min={1} required placeholder="e.g. 6" />
                  </div>
                  <Field label="Age Groups" placeholder="e.g. 2 adults, 3 children (age 5–10)" />
                </>
              )}

              {t.id === "private-event" && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Company" placeholder="Optional" />
                    <Field label="Event Type" placeholder="Birthday, team-building, etc." />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Estimated Pax" type="number" min={1} required />
                    <Field label="Date" type="date" required />
                  </div>
                  <Field label="Budget Range" placeholder="e.g. RM 1,000–2,000" />
                </>
              )}

              <Button type="submit" className="w-fit mt-2 bg-terracotta hover:bg-terracotta/80 text-white">
                Submit Request
              </Button>
            </motion.form>
          </AnimatePresence>
        </TabsContent>
      ))}
    </Tabs>
  );
}
