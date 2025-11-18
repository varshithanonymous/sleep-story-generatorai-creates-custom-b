import "./globals.css";

export const metadata = {
  title: "DreamWeaver AI",
  description: "Crafting Dreams, One Story at a Time",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">
        {children}
      </body>
    </html>
  );
}
