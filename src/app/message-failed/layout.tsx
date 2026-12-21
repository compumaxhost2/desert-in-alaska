import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Message Not Sent",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MessageFailedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
