import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "CHETANA | Kannada Catholic Church Media", description: "Kannada Catholic hymns and Sunday Mass presentations.", manifest: "/manifest.webmanifest", appleWebApp: { capable: true, statusBarStyle: "default", title: "CHETANA" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }