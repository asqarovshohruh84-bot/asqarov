'use client'

import { useEffect, useMemo, useState } from 'react'
import { menu as baseMenu } from '@/lib/menu-data'
import type { MenuOverride, SiteConfig } from '@/components/booking-context'

const ADMIN_USER = 'admin'
const ADMIN_PASSWORD = 'dilargo2026'

type DraftItem = {
  id: string
  name: string
  ruName: string
  enName: string
  price: number
}

const defaultSiteConfig: SiteConfig = {
  phone: '+998 94 557 11 70',
  address: 'Qo‘qon shahri, Zilol mahalla',
  hours: 'Har kuni 10:00 dan 00:00 gacha',
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [saved, setSaved] = useState('')
  const [query, setQuery] = useState('')
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(defaultSiteConfig)
  const [draftItems, setDraftItems] = useState<DraftItem[]>([])

  useEffect(() => {
    setAuthenticated(window.sessionStorage.getItem('di-largo-admin') === '1')

    const overrides = JSON.parse(
      window.localStorage.getItem('di-largo-menu-overrides') ?? '{}',
    ) as Record<string, MenuOverride>
    const storedConfig = JSON.parse(
      window.localStorage.getItem('di-largo-site-config') ?? '{}',
    ) as Partial<SiteConfig>

    setSiteConfig({ ...defaultSiteConfig, ...storedConfig })
    setDraftItems(
      baseMenu.flatMap((category) =>
        category.items.map((item) => ({
          id: item.id,
          name: overrides[item.id]?.name ?? item.name,
          ruName: overrides[item.id]?.ruName ?? item.ruName ?? '',
          enName: overrides[item.id]?.enName ?? item.enName ?? '',
          price: overrides[item.id]?.price ?? item.price,
        })),
      ),
    )
  }, [])

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return draftItems
    return draftItems.filter((item) =>
      `${item.id} ${item.name} ${item.ruName} ${item.enName}`.toLowerCase().includes(normalized),
    )
  }, [draftItems, query])

  const login = (event: React.FormEvent) => {
    event.preventDefault()
    if (username.trim() === ADMIN_USER && password === ADMIN_PASSWORD) {
      window.sessionStorage.setItem('di-largo-admin', '1')
      setAuthenticated(true)
      setLoginError('')
    } else {
      setLoginError('Login yoki parol noto‘g‘ri.')
    }
  }

  const logout = () => {
    window.sessionStorage.removeItem('di-largo-admin')
    setAuthenticated(false)
  }

  const updateItem = (id: string, field: 'name' | 'ruName' | 'enName' | 'price', value: string) => {
    setDraftItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, [field]: field === 'price' ? Number(value) || 0 : value }
          : item,
      ),
    )
  }

  const save = () => {
    const overrides: Record<string, MenuOverride> = {}
    draftItems.forEach((item) => {
      const original = baseMenu.flatMap((category) => category.items).find((base) => base.id === item.id)
      if (
        original &&
        (item.name !== original.name ||
          item.ruName !== (original.ruName ?? '') ||
          item.enName !== (original.enName ?? '') ||
          item.price !== original.price)
      ) {
        overrides[item.id] = {
          name: item.name,
          ruName: item.ruName,
          enName: item.enName,
          price: item.price,
        }
      }
    })

    window.localStorage.setItem('di-largo-menu-overrides', JSON.stringify(overrides))
    window.localStorage.setItem('di-largo-site-config', JSON.stringify(siteConfig))
    window.dispatchEvent(new Event('di-largo-data-updated'))
    setSaved('O‘zgarishlar saqlandi.')
    window.setTimeout(() => setSaved(''), 3000)
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#0f1a16] px-4 py-16 text-[#ede6d6]">
        <form onSubmit={login} className="mx-auto flex max-w-sm flex-col gap-5 rounded-2xl border border-[#2a3c35] bg-[#16241f] p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c9a35b]">Di Largo</p>
            <h1 className="mt-2 font-serif text-3xl">Admin panel</h1>
          </div>
          <label className="flex flex-col gap-2 text-sm text-[#a3b1a8]">
            Login
            <input value={username} onChange={(event) => setUsername(event.target.value)} className="h-12 rounded-xl border border-[#2a3c35] bg-[#0f1a16] px-4 text-[#ede6d6] outline-none focus:border-[#c9a35b]" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#a3b1a8]">
            Parol
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 rounded-xl border border-[#2a3c35] bg-[#0f1a16] px-4 text-[#ede6d6] outline-none focus:border-[#c9a35b]" />
          </label>
          {loginError && <p className="text-sm text-[#e07a5f]">{loginError}</p>}
          <button type="submit" className="h-12 rounded-full bg-[#c9a35b] font-semibold text-[#0f1a16]">Kirish</button>
        </form>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0f1a16] text-[#ede6d6]">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c9a35b]">Di Largo</p>
            <h1 className="mt-2 font-serif text-4xl">Admin panel</h1>
          </div>
          <div className="flex gap-3">
            <a href="/" className="rounded-full border border-[#2a3c35] px-5 py-2.5 text-sm">Saytga qaytish</a>
            <button type="button" onClick={logout} className="rounded-full border border-[#2a3c35] px-5 py-2.5 text-sm">Chiqish</button>
          </div>
        </div>

        <section className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#2a3c35] bg-[#16241f] p-5 md:grid-cols-3">
          <label className="flex flex-col gap-2 text-sm text-[#a3b1a8]">
            Telefon
            <input value={siteConfig.phone} onChange={(event) => setSiteConfig((current) => ({ ...current, phone: event.target.value }))} className="h-11 rounded-xl border border-[#2a3c35] bg-[#0f1a16] px-4 text-[#ede6d6]" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#a3b1a8]">
            Manzil
            <input value={siteConfig.address} onChange={(event) => setSiteConfig((current) => ({ ...current, address: event.target.value }))} className="h-11 rounded-xl border border-[#2a3c35] bg-[#0f1a16] px-4 text-[#ede6d6]" />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#a3b1a8]">
            Ish vaqti
            <input value={siteConfig.hours} onChange={(event) => setSiteConfig((current) => ({ ...current, hours: event.target.value }))} className="h-11 rounded-xl border border-[#2a3c35] bg-[#0f1a16] px-4 text-[#ede6d6]" />
          </label>
        </section>

        <section className="rounded-2xl border border-[#2a3c35] bg-[#16241f] p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl">Menyu va narxlar</h2>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Taom qidirish..." className="h-11 w-full max-w-sm rounded-full border border-[#2a3c35] bg-[#0f1a16] px-4 text-sm text-[#ede6d6]" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#2a3c35] text-[#a3b1a8]">
                  <th className="px-3 py-3">O‘zbekcha</th>
                  <th className="px-3 py-3">Русский</th>
                  <th className="px-3 py-3">English</th>
                  <th className="px-3 py-3">Narx</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id} className="border-b border-[#2a3c35]/70">
                    <td className="px-3 py-2"><input value={item.name} onChange={(event) => updateItem(item.id, 'name', event.target.value)} className="h-10 w-full rounded-lg border border-[#2a3c35] bg-[#0f1a16] px-3" /></td>
                    <td className="px-3 py-2"><input value={item.ruName} onChange={(event) => updateItem(item.id, 'ruName', event.target.value)} className="h-10 w-full rounded-lg border border-[#2a3c35] bg-[#0f1a16] px-3" /></td>
                    <td className="px-3 py-2"><input value={item.enName} onChange={(event) => updateItem(item.id, 'enName', event.target.value)} className="h-10 w-full rounded-lg border border-[#2a3c35] bg-[#0f1a16] px-3" /></td>
                    <td className="px-3 py-2"><input type="number" min="0" value={item.price} onChange={(event) => updateItem(item.id, 'price', event.target.value)} className="h-10 w-28 rounded-lg border border-[#2a3c35] bg-[#0f1a16] px-3" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-6 flex items-center gap-4">
          <button type="button" onClick={save} className="h-12 rounded-full bg-[#c9a35b] px-7 text-sm font-semibold text-[#0f1a16]">Saqlash</button>
          {saved && <p role="status" className="text-sm text-[#c9a35b]">{saved}</p>}
        </div>
      </div>
    </main>
  )
}
