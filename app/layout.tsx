// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";

// 👇 แก้ตรงนี้ครับ
export const metadata: Metadata = {
  title: "Name | Portfolio",  // ข้อความที่จะขึ้นบนแท็บ
  description: "รวมผลงาน Web Developer ของ [ชื่อของคุณ]", // คำอธิบายเวลาแชร์ลง Facebook/Twitter
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}