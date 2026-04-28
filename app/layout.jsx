export const metadata = {
  title: 'Trust & Safety — NimbleS2P',
  description: 'Enterprise-grade security built for trust. SOC 2 Type II, ISO 27001, GDPR compliant.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin:0, padding:0, overflowX:'hidden' }}>{children}</body>
    </html>
  );
}
