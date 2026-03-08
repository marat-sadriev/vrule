import Link from 'next/link'

const sections = [
  {
    title: 'Обзоры',
    href: '/obzory',
    description: 'Подробные тест-драйвы и обзоры автомобилей',
  },
  {
    title: 'Как сделать',
    href: '/kak-sdelat',
    description: 'Инструкции по обслуживанию и ремонту',
  },
  {
    title: 'Новости',
    href: '/novosti',
    description: 'Последние новости автомобильного мира',
  },
  {
    title: 'Марки',
    href: '/marki',
    description: 'Каталог автомобильных марок и моделей',
  },
]

export default function HomePage() {
  return (
    <div>
      <section className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
          Автомобильный журнал
        </h1>
        <p className="text-lg text-gray-600">
          Обзоры, сравнения, инструкции и новости — всё об автомобилях
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="block p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all"
          >
            <h2 className="font-semibold text-gray-900 mb-1">{section.title}</h2>
            <p className="text-sm text-gray-500">{section.description}</p>
          </Link>
        ))}
      </section>
    </div>
  )
}
