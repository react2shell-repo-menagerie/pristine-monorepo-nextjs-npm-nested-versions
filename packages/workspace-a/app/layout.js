import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test - Nested Versions',
  description: 'Test Case #4: Multiple Installed Versions (npm workspaces with nested node_modules)',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
