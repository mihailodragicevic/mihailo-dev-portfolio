import type { Metadata } from "next";
import { BookingApp } from "@/demos/barber-shop/client/BookingApp";
import { DemoBar } from "@/demos/barber-shop/DemoBar";

export const metadata: Metadata = { title: "Zakaži termin" };

export default function BarberApp() {
  return (
    <div className="bs-full">
      <DemoBar to="/barber-shop/panel" label="Open the staff panel" short="Staff panel" />
      <main className="bs-full-in">
        <BookingApp start="pocetna" />
      </main>
    </div>
  );
}
