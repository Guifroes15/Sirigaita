export const metadata = {
  title: 'Sirigaita Calçados · Dia dos Namorados 2026',
  description: 'O presente perfeito pra ela. Curadoria de botas, tênis e sandálias selecionadas — em poucos passos.',
  openGraph: {
    title: 'Sirigaita Calçados · Dia dos Namorados',
    description: 'O presente perfeito pra ela.',
    type: 'website',
    locale: 'pt_BR',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#FAFAF7',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
