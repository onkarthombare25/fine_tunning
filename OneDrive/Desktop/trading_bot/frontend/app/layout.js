export const metadata = {
  title: "AI Stock Analyst",
  description: "Agentic AI for Stock Research",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}