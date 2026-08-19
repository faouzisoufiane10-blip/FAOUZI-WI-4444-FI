import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'wifite2 \u2014 wireless auditing, automated',
      },
      {
        name: 'description',
        content:
          'A complete rewrite of wifite: a Python tool for auditing wireless networks. WPS Pixie-Dust, PMKID, WPA handshake, and WEP attacks \u2014 automated.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="scanlines grain">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
