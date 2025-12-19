export const metadata = {
  title: 'My Pizza Shop | Админка',
  description: 'My Pizza Shop — админ панель',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      DASHBOARD HEADER
      <body>{children}</body>
    </html>
  );
}
