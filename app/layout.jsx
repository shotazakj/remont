import '../src/index.css'

export const metadata = {
  title: 'Qala Remont — ремонт квартир под ключ',
  description: 'Ремонт квартир под ключ и дизайн интерьера в Астане и Алматы. Расчёт сметы, фиксированные этапы и гарантия.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
