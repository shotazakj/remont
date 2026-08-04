'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Hammer,
  Menu,
  MessageCircle,
  MoveHorizontal,
  Phone,
  Ruler,
  ShieldCheck,
  X,
} from 'lucide-react'

const packages = [
  {
    id: 'cosmetic',
    title: 'Косметический',
    price: 55000,
    time: 'от 30 дней',
    description: 'Освежить квартиру без сложной перепланировки.',
    items: ['Демонтаж покрытий', 'Стены и потолки', 'Ламинат и плинтусы', 'Электрика по необходимости'],
  },
  {
    id: 'comfort',
    title: 'Комфорт',
    price: 95000,
    time: 'от 60 дней',
    description: 'Полный ремонт для новостройки или вторичного жилья.',
    items: ['Полный демонтаж', 'Черновые и чистовые работы', 'Сантехника и электрика', 'Комплектация материалов'],
    popular: true,
  },
  {
    id: 'design',
    title: 'Дизайнерский',
    price: 145000,
    time: 'от 90 дней',
    description: 'Ремонт по индивидуальному дизайн-проекту.',
    items: ['Авторский дизайн-проект', 'Нестандартные решения', 'Подбор мебели и света', 'Авторский надзор'],
  },
]

const stages = [
  ['01', 'Замер и консультация', 'Выезжаем на объект, обсуждаем задачи и бюджет.'],
  ['02', 'Смета и договор', 'Фиксируем объём работ, этапы, стоимость и сроки.'],
  ['03', 'Дизайн и закупка', 'Готовим проект и комплектуем объект материалами.'],
  ['04', 'Ремонт', 'Выполняем работы, отправляем фотоотчёты по этапам.'],
  ['05', 'Приёмка', 'Устраняем замечания, убираем объект и передаём ключи.'],
]

const reviews = [
  {
    name: 'Айгерим, Астана',
    object: '2-комнатная, 64 м²',
    text: 'Смета почти не изменилась, доплаты заранее согласовывали. Квартиру сдали на четыре дня позже, но всё объяснили и исправили мелкие замечания.',
  },
  {
    name: 'Данияр, Алматы',
    object: 'Новостройка, 78 м²',
    text: 'Заказывали пакет «Комфорт» и дизайн кухни-гостиной. Удобно, что один менеджер отвечал и за материалы, и за бригаду.',
  },
  {
    name: 'Мадина, Астана',
    object: '1-комнатная, 42 м²',
    text: 'Нужен был простой ремонт под аренду. Помогли не выйти из бюджета и подобрали практичные материалы.',
  },
]

const projectImages = [
  {
    title: 'Кухня-гостиная, 54 м²',
    before: './images/kitchen-before.png',
    after: './images/kitchen-after.png',
  },
  {
    title: 'Спальня, 18 м²',
    before: './images/bedroom-before.png',
    after: './images/bedroom-after.png',
  },
]

function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(value)) + ' ₸'
}

function formatPhone(value) {
  const rawValue = value.trim()
  let digits = rawValue.replace(/\D/g, '')

  if (rawValue.startsWith('+7')) {
    digits = digits.slice(1)
  } else if (digits.length > 10 && (digits.startsWith('7') || digits.startsWith('8'))) {
    digits = digits.slice(1)
  }

  const localNumber = digits.slice(0, 10)
  if (!localNumber) return rawValue.startsWith('+7') ? '+7 ' : ''

  let formatted = `+7 (${localNumber.slice(0, 3)}`
  if (localNumber.length >= 3) formatted += ')'
  if (localNumber.length > 3) formatted += ` ${localNumber.slice(3, 6)}`
  if (localNumber.length > 6) formatted += `-${localNumber.slice(6, 8)}`
  if (localNumber.length > 8) formatted += `-${localNumber.slice(8, 10)}`

  return formatted
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-base leading-7 text-black/60">{text}</p>}
    </div>
  )
}

function BeforeAfter({ item }) {
  const [position, setPosition] = useState(50)

  return (
    <article className="border border-line bg-white p-3">
      <div className="relative aspect-[4/3] overflow-hidden bg-soft">
        <img className="absolute inset-0 h-full w-full object-cover" src={item.after} alt={`${item.title} после ремонта`} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img className="h-full w-full object-cover" src={item.before} alt={`${item.title} до ремонта`} />
        </div>
        <div className="absolute bottom-3 left-3 z-10 bg-ink px-2 py-1 text-xs font-bold text-white">ДО</div>
        <div className="absolute bottom-3 right-3 z-10 bg-accent px-2 py-1 text-xs font-bold text-white">ПОСЛЕ</div>
        <div className="absolute inset-y-0 z-10 w-0.5 bg-white" style={{ left: `${position}%` }}>
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md">
            <MoveHorizontal size={19} aria-hidden="true" />
          </div>
        </div>
        <input
          className="before-after-range"
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label={`Сравнить фото до и после: ${item.title}`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
      <p className="px-1 pb-1 pt-3 font-bold">{item.title}</p>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [area, setArea] = useState(60)
  const [packageId, setPackageId] = useState('comfort')
  const [city, setCity] = useState('astana')
  const [withDesign, setWithDesign] = useState(true)
  const [form, setForm] = useState({ name: '', phone: '', city: 'Астана', messenger: 'whatsapp' })
  const [formError, setFormError] = useState('')

  const selectedPackage = packages.find((item) => item.id === packageId) ?? packages[1]
  const estimate = useMemo(() => {
    const safeArea = Math.max(20, Math.min(300, Number(area) || 20))
    const cityCoefficient = city === 'almaty' ? 1.05 : 1
    const designPrice = withDesign && packageId !== 'design' ? safeArea * 12000 : 0
    const total = safeArea * selectedPackage.price * cityCoefficient + designPrice
    return { min: total * 0.93, max: total * 1.12 }
  }, [area, city, packageId, selectedPackage.price, withDesign])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitLead = (event) => {
    event.preventDefault()
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length !== 11) {
      setFormError('Укажите имя и корректный номер телефона.')
      return
    }
    setFormError('')
    const message = encodeURIComponent(
      `Здравствуйте! Меня зовут ${form.name}. Нужен ремонт в городе ${form.city}. Площадь около ${area} м². Перезвоните мне: ${form.phone}`,
    )
    if (form.messenger === 'telegram') {
      window.open(`https://t.me/remont_kz?text=${message}`, '_blank', 'noopener,noreferrer')
    } else {
      window.open(`https://wa.me/77000000000?text=${message}`, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <button onClick={() => scrollTo('top')} className="text-left" aria-label="На главную">
            <span className="block text-lg font-black leading-none">QALA REMONT</span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-black/55">Астана · Алматы</span>
          </button>

          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex" aria-label="Основная навигация">
            <button onClick={() => scrollTo('projects')} className="hover:text-accent">Проекты</button>
            <button onClick={() => scrollTo('packages')} className="hover:text-accent">Пакеты</button>
            <button onClick={() => scrollTo('stages')} className="hover:text-accent">Этапы</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-accent">Отзывы</button>
          </nav>

          <div className="hidden items-center gap-4 sm:flex">
            <a className="text-sm font-bold" href="tel:+77000000000">+7 700 000 00 00</a>
            <button onClick={() => scrollTo('contact')} className="bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-[#9f3c24]">
              Оставить заявку
            </button>
          </div>

          <button className="p-2 sm:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-line bg-paper px-4 py-4 sm:hidden">
            <div className="grid gap-3 text-left font-semibold">
              <button onClick={() => scrollTo('projects')}>Проекты</button>
              <button onClick={() => scrollTo('packages')}>Пакеты</button>
              <button onClick={() => scrollTo('stages')}>Этапы</button>
              <button onClick={() => scrollTo('reviews')}>Отзывы</button>
              <button onClick={() => scrollTo('contact')} className="mt-2 bg-accent px-4 py-3 text-white">Оставить заявку</button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col justify-center px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="border border-line bg-white px-3 py-1 text-xs font-bold">Договор и смета</span>
                <span className="border border-line bg-white px-3 py-1 text-xs font-bold">Гарантия 2 года</span>
              </div>
              <h1 className="max-w-3xl text-4xl font-black leading-[1.05] sm:text-6xl">
                Ремонт квартир <span className="text-accent">под ключ</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-black/65">
                Дизайн интерьера, материалы и все работы в одной компании. Работаем в Астане и Алматы.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollTo('calculator')} className="flex items-center justify-center gap-2 bg-ink px-6 py-4 font-bold text-white hover:bg-black">
                  Рассчитать стоимость <ArrowRight size={18} />
                </button>
                <button onClick={() => scrollTo('projects')} className="border border-ink px-6 py-4 font-bold hover:bg-white">
                  Посмотреть работы
                </button>
              </div>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-5 text-sm">
                <div><b className="block text-xl">7 лет</b><span className="text-black/55">в ремонте</span></div>
                <div><b className="block text-xl">126</b><span className="text-black/55">объектов</span></div>
                <div><b className="block text-xl">1 день</b><span className="text-black/55">на смету</span></div>
              </div>
            </div>
            <div className="min-h-[420px] border-l border-line bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85')] bg-cover bg-center lg:min-h-[650px]">
              <div className="flex h-full items-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-6">
                <div className="max-w-xs bg-paper p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">Последний объект</p>
                  <p className="mt-1 font-bold">Квартира 83 м² · Алматы</p>
                  <p className="mt-1 text-sm text-black/60">Ремонт и комплектация за 87 дней</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="calculator" className="border-b border-line bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Калькулятор" title="Предварительная смета за минуту" text="Расчёт ориентировочный. Точную стоимость фиксируем после замера и согласования проекта." />
            <div className="grid border border-line lg:grid-cols-[1fr_0.75fr]">
              <div className="grid gap-6 p-5 sm:p-8">
                <label className="grid gap-2">
                  <span className="flex items-center justify-between font-bold">Площадь квартиры <b className="text-accent">{area} м²</b></span>
                  <input type="range" min="20" max="200" step="1" value={area} onChange={(e) => setArea(Number(e.target.value))} className="accent-[#ba4a2d]" />
                  <div className="flex justify-between text-xs text-black/45"><span>20 м²</span><span>200 м²</span></div>
                </label>

                <fieldset>
                  <legend className="mb-3 font-bold">Пакет ремонта</legend>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {packages.map((item) => (
                      <label key={item.id} className={`cursor-pointer border p-4 ${packageId === item.id ? 'border-accent bg-[#fff5f1]' : 'border-line'}`}>
                        <input className="sr-only" type="radio" name="package" value={item.id} checked={packageId === item.id} onChange={() => setPackageId(item.id)} />
                        <span className="block font-bold">{item.title}</span>
                        <span className="mt-1 block text-xs text-black/55">от {formatPrice(item.price)}/м²</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="font-bold">Город</span>
                    <span className="relative">
                      <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full appearance-none border border-line bg-white px-4 py-3 pr-10">
                        <option value="astana">Астана</option>
                        <option value="almaty">Алматы</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-3.5" size={18} />
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 self-end border border-line px-4 py-3">
                    <input type="checkbox" checked={withDesign} onChange={(e) => setWithDesign(e.target.checked)} className="h-4 w-4 accent-[#ba4a2d]" disabled={packageId === 'design'} />
                    <span className="text-sm font-bold">Добавить дизайн-проект</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-ink p-6 text-white sm:p-8">
                <div>
                  <p className="text-sm text-white/55">Ориентировочная стоимость</p>
                  <p className="mt-3 text-3xl font-black sm:text-4xl">{formatPrice(estimate.min)}</p>
                  <p className="mt-1 text-xl text-white/70">— {formatPrice(estimate.max)}</p>
                  <div className="mt-7 grid gap-3 border-t border-white/15 pt-5 text-sm">
                    <p className="flex justify-between gap-4"><span className="text-white/55">Пакет</span><b>{selectedPackage.title}</b></p>
                    <p className="flex justify-between gap-4"><span className="text-white/55">Срок</span><b>{selectedPackage.time}</b></p>
                    <p className="flex justify-between gap-4"><span className="text-white/55">Дизайн</span><b>{withDesign || packageId === 'design' ? 'включён' : 'не включён'}</b></p>
                  </div>
                </div>
                <button onClick={() => scrollTo('contact')} className="mt-8 flex items-center justify-center gap-2 bg-accent px-5 py-4 font-bold hover:bg-[#cf5b3c]">
                  Получить точную смету <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="border-b border-line py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="До и после" title="Что меняется после ремонта" text="Перетащите разделитель, чтобы сравнить помещение до начала работ и готовый интерьер." />
            <div className="grid gap-5 md:grid-cols-2">
              {projectImages.map((item) => <BeforeAfter key={item.title} item={item} />)}
            </div>
          </div>
        </section>

        <section id="packages" className="border-b border-line bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Пакеты ремонта" title="Выберите подходящий уровень" text="Материалы считаются отдельно: их подбираем под ваш бюджет и показываем все чеки." />
            <div className="grid gap-4 lg:grid-cols-3">
              {packages.map((item) => (
                <article key={item.id} className={`relative flex flex-col border p-6 ${item.popular ? 'border-accent bg-[#fff8f5]' : 'border-line bg-paper'}`}>
                  {item.popular && <span className="absolute right-4 top-4 bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white">Чаще выбирают</span>}
                  <h3 className="pr-24 text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-black/55">{item.description}</p>
                  <p className="mt-6 text-2xl font-black">от {formatPrice(item.price)}<span className="text-sm font-normal text-black/50"> / м²</span></p>
                  <p className="mt-1 text-sm font-bold text-accent">{item.time}</p>
                  <ul className="mt-6 grid gap-3 border-t border-line pt-5">
                    {item.items.map((text) => (
                      <li key={text} className="flex gap-2 text-sm"><Check className="mt-0.5 shrink-0 text-accent" size={16} /> {text}</li>
                    ))}
                  </ul>
                  <button onClick={() => { setPackageId(item.id); scrollTo('calculator') }} className="mt-8 border border-ink px-5 py-3 font-bold hover:bg-ink hover:text-white">
                    Рассчитать пакет
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stages" className="border-b border-line py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Как работаем" title="Пять понятных этапов" text="У каждого этапа есть результат, срок и акт приёмки." />
            <div className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-5">
              {stages.map(([number, title, text]) => (
                <article key={number} className="min-h-52 border-b border-r border-line bg-paper p-5">
                  <span className="text-3xl font-black text-accent">{number}</span>
                  <h3 className="mt-8 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-black/55">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-ink py-14 text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:px-6">
            <div className="flex gap-4">
              <ShieldCheck className="shrink-0 text-[#e67a5d]" size={30} />
              <div><h3 className="font-bold">Гарантия 2 года</h3><p className="mt-2 text-sm leading-6 text-white/55">Гарантийные обязательства прописываем в договоре.</p></div>
            </div>
            <div className="flex gap-4">
              <Clock3 className="shrink-0 text-[#e67a5d]" size={30} />
              <div><h3 className="font-bold">Сроки зафиксированы</h3><p className="mt-2 text-sm leading-6 text-white/55">За просрочку по нашей вине предусмотрена неустойка.</p></div>
            </div>
            <div className="flex gap-4">
              <Ruler className="shrink-0 text-[#e67a5d]" size={30} />
              <div><h3 className="font-bold">Технический контроль</h3><p className="mt-2 text-sm leading-6 text-white/55">Прораб проверяет скрытые и чистовые работы.</p></div>
            </div>
          </div>
        </section>

        <section id="reviews" className="border-b border-line bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Отзывы" title="Что говорят клиенты" />
            <div className="grid gap-4 lg:grid-cols-3">
              {reviews.map((review) => (
                <blockquote key={review.name} className="border border-line bg-paper p-6">
                  <p className="text-lg leading-8">«{review.text}»</p>
                  <footer className="mt-6 border-t border-line pt-4">
                    <cite className="not-italic font-bold">{review.name}</cite>
                    <span className="mt-1 block text-sm text-black/50">{review.object}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionTitle eyebrow="Заявка" title="Обсудим ваш ремонт" text="Оставьте контакты — уточним задачу и договоримся о бесплатном замере." />
              <div className="grid gap-3 text-sm">
                <a href="tel:+77000000000" className="flex items-center gap-3 font-bold"><Phone size={18} /> +7 700 000 00 00</a>
                <p className="flex items-center gap-3"><Clock3 size={18} /> Ежедневно, 09:00–20:00</p>
                <p className="flex items-center gap-3"><Hammer size={18} /> Астана и Алматы</p>
              </div>
            </div>

            <form onSubmit={submitLead} className="grid gap-4 border border-line bg-white p-5 sm:grid-cols-2 sm:p-8">
              <label className="grid gap-2">
                <span className="text-sm font-bold">Ваше имя</span>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border border-line bg-paper px-4 py-3" placeholder="Айдар" autoComplete="name" />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold">Телефон</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
                  onFocus={() => !form.phone && setForm({ ...form, phone: '+7 ' })}
                  onBlur={() => form.phone.trim() === '+7' && setForm({ ...form, phone: '' })}
                  className="border border-line bg-paper px-4 py-3"
                  placeholder="+7 (700) 000-00-00"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={18}
                  aria-describedby="phone-hint"
                />
                <span id="phone-hint" className="text-xs text-black/45">10 цифр после +7</span>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold">Город</span>
                <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="border border-line bg-paper px-4 py-3">
                  <option>Астана</option>
                  <option>Алматы</option>
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold">Ответить в</span>
                <select value={form.messenger} onChange={(e) => setForm({ ...form, messenger: e.target.value })} className="border border-line bg-paper px-4 py-3">
                  <option value="whatsapp">WhatsApp</option>
                  <option value="telegram">Telegram</option>
                </select>
              </label>
              {formError && <p className="text-sm font-bold text-red-700 sm:col-span-2" role="alert">{formError}</p>}
              <button type="submit" className="flex items-center justify-center gap-2 bg-accent px-6 py-4 font-bold text-white hover:bg-[#9f3c24] sm:col-span-2">
                <MessageCircle size={19} /> Отправить в мессенджер
              </button>
              <p className="text-xs leading-5 text-black/45 sm:col-span-2">Нажимая кнопку, вы соглашаетесь на обработку контактных данных.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-soft py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-black/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p><b className="text-ink">QALA REMONT</b> · Ремонт квартир под ключ</p>
          <p>Астана · Алматы · © 2026</p>
        </div>
      </footer>
    </div>
  )
}

export default App
