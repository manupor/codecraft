import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the studio",
  description: "Codecraftt is a design and development studio in Costa Rica led by Manuel Portuguez, with more than 10 years building websites and software.",
  alternates: { canonical: "https://codecraftt.com/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
