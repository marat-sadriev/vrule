import Link from 'next/link'

const nav = [
  { label: 'Обзоры', href: '/obzory' },
  { label: 'Как сделать', href: '/kak-sdelat' },
  { label: 'Новости', href: '/novosti' },
  { label: 'Марки', href: '/marki' },
]

export default function Header() {
  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-4 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold tracking-tight">
          VRule
        </Link>
        <nav className="flex gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
