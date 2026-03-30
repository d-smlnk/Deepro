import './global.css';

export const metadata = {
  title: 'Deepro Oilfield Supply',
  description: 'Oilfield solutions website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}