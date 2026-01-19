jsimport './globals.css'

export const metadata = {
  title: 'HOA Maintenance Dashboard',
  description: 'Search and filter maintenance tasks across all HOA properties',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}