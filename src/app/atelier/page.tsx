"use client";

import React, { useState } from "react";
import { Calendar, MapPin, CheckCircle2, Phone, Clock } from "lucide-react";
import { SALONS } from "@/data/catalog";
import { AtelierAppointmentRequest } from "@/types/maison";
import { Footer } from "@/components/Footer";

const SERVICES: AtelierAppointmentRequest["service"][] = [
  "Haute Couture Fitting",
  "Bespoke Tailoring",
  "Bridal & Eveningwear",
  "Private Archive Viewing",
];

export default function AtelierPage() {
  const [form, setForm] = useState<AtelierAppointmentRequest>({
    salonId: "paris",
    service: "Haute Couture Fitting",
    preferredDate: "",
    preferredTime: "14:00",
    fullName: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const selectedSalon = SALONS.find((s) => s.id === form.salonId) ?? SALONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `MD-ATELIER-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(ref);
  };

  return (
    <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex-1">
        <div className="max-w-3xl pb-12 hairline-b space-y-3">
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
            By Private Invitation &amp; Appointment
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-5xl text-bone">
            The Private Salons
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Reserve a confidential consultation in Paris, Milan, or London with
            our Head Cutters and Premières d&apos;Atelier. Champagne hospitality and
            archival fabric books are prepared prior to your arrival.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
              Select a Salon
            </h2>
            <div className="space-y-4">
              {SALONS.map((salon) => {
                const active = form.salonId === salon.id;
                return (
                  <button
                    key={salon.id}
                    type="button"
                    onClick={() => setForm({ ...form, salonId: salon.id })}
                    className={`w-full text-left p-6 border transition-colors cursor-pointer ${
                      active
                        ? "border-amber bg-ground-secondary text-bone"
                        : "border-hairline bg-ground text-ink-secondary hover:border-bone/40 hover:text-bone"
                    }`}
                  >
                    <p
                      className={`text-[10.5px] uppercase tracking-[0.14em] ${
                        active ? "text-amber" : "text-teal"
                      }`}
                    >
                      {salon.specialty}
                    </p>
                    <h3 className="font-display text-xl tracking-[-0.02em] text-bone mt-1">
                      {salon.city}
                    </h3>
                    <div className="mt-4 space-y-1.5 text-xs text-ink-secondary">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-amber" />
                        {salon.address}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 shrink-0 text-teal" />
                        {salon.hours}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 shrink-0 text-muted" />
                        {salon.phone}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            {confirmedRef ? (
              <div className="bg-ground-secondary p-8 sm:p-12 space-y-6 border border-hairline">
                <CheckCircle2 className="w-10 h-10 text-amber stroke-[1.5]" />
                <div className="space-y-2">
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
                    Appointment Registered
                  </p>
                  <h2 className="font-display text-3xl tracking-[-0.02em] text-bone">
                    We Await You at {selectedSalon.city}
                  </h2>
                  <p className="text-xs tracking-[0.14em] uppercase text-ink-secondary">
                    Dossier Reference: {confirmedRef}
                  </p>
                </div>
                <div className="py-6 hairline-t hairline-b grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-muted uppercase tracking-[0.14em] text-[10.5px]">
                      Client
                    </p>
                    <p className="text-bone mt-1 font-medium">{form.fullName}</p>
                  </div>
                  <div>
                    <p className="text-muted uppercase tracking-[0.14em] text-[10.5px]">
                      Consultation
                    </p>
                    <p className="text-bone mt-1 font-medium">{form.service}</p>
                  </div>
                  <div>
                    <p className="text-muted uppercase tracking-[0.14em] text-[10.5px]">
                      Requested Date &amp; Time
                    </p>
                    <p className="text-bone mt-1 font-medium">
                      {form.preferredDate} at {form.preferredTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted uppercase tracking-[0.14em] text-[10.5px]">
                      Salon Address
                    </p>
                    <p className="text-bone mt-1 font-medium">
                      {selectedSalon.address}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Our Salon Director will confirm your private suite by telephone or
                  email within two hours.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmedRef(null)}
                  className="border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-6 py-3 hover:border-amber hover:text-amber transition-colors cursor-pointer"
                >
                  Schedule Another Consultation
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-ground-secondary p-8 sm:p-10 border border-hairline space-y-6"
              >
                <div className="pb-4 hairline-b">
                  <h2 className="font-display text-2xl tracking-[-0.02em] text-bone">
                    Request Consultation — {selectedSalon.city}
                  </h2>
                </div>

                <div>
                  <label className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2">
                    Service Discipline
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICES.map((srv) => (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => setForm({ ...form, service: srv })}
                        className={`py-3 px-4 text-left text-xs border transition-colors cursor-pointer ${
                          form.service === srv
                            ? "border-amber text-amber bg-ground"
                            : "bg-ground border-hairline text-ink-secondary hover:text-bone"
                        }`}
                      >
                        {srv}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="appt-date"
                      className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      required
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm({ ...form, preferredDate: e.target.value })
                      }
                      className="w-full bg-ground border border-hairline px-3.5 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="appt-time"
                      className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="appt-time"
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm({ ...form, preferredTime: e.target.value })
                      }
                      className="w-full bg-ground border border-hairline px-3.5 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                    >
                      <option value="10:30">10:30 — Morning Salon</option>
                      <option value="14:00">14:00 — Afternoon Fitting</option>
                      <option value="16:30">16:30 — Late Afternoon</option>
                      <option value="18:30">18:30 — Private Evening Suite</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Comtesse Éléonore de Valois"
                      className="w-full bg-ground border border-hairline px-3.5 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="client@domain.com"
                      className="w-full bg-ground border border-hairline px-3.5 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-phone"
                    className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                  >
                    Telephone
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+33 6 12 34 56 78"
                    className="w-full bg-ground border border-hairline px-3.5 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                  >
                    Commission Notes &amp; Occasion (Optional)
                  </label>
                  <textarea
                    id="client-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Specify eveningwear requirements, fabric preferences, or travel dates..."
                    className="w-full bg-ground border border-hairline px-3.5 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full border border-bone text-bone text-[10.5px] uppercase tracking-[0.15em] py-4 hover:border-amber hover:text-amber transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 stroke-[1.5]" />
                  Confirm Private Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
