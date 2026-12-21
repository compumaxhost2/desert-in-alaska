import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Commercial Service Appointment",
  description:
    "Schedule commercial HVAC, fire suppression, kitchen exhaust, or gas piping service with Desert In Alaska in Detroit.",
  alternates: {
    canonical: "/book-appointment",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function BookAppointmentLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
