import type { Metadata } from "next";
import "../styles/index.css"; // Ensure this path matches your folder structure!

export const metadata: Metadata = {
  title: "NikNumb",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* suppressHydrationWarning prevents errors from browser extensions */}
      <body 
        className="bg-[#050505] text-gray-100 antialiased"
        suppressHydrationWarning={true} 
      >
        {children}
      </body>
    </html>
  );
}