import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Discovery",
  description:
    "Share your executive support, digital operations, or AI automation requirements to start a project with Ihoon Isaac.",
};

export default function DiscoveryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
