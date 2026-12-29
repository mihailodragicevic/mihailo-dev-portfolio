import type { Metadata } from "next";
import { DemoBar } from "@/demos/barber-shop/DemoBar";
import { Panel } from "@/demos/barber-shop/panel/Panel";

export const metadata: Metadata = { title: "Panel za frizera" };

export default function BarberPanel() {
  return (
    <div className="bs-full">
      <DemoBar to="/barber-shop" label="Open the booking page" short="Booking" />
      <Panel />
    </div>
  );
}
