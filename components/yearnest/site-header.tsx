'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Bell, Menu, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_ITEMS } from '@/lib/years'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-[5px]" aria-label="YearNest home">
      <Image
        src="/images/yearnest-logo.png"
        alt=""
        width={36}
        height={34}
        priority
        className="h-[34px] w-[36px]"
      />
      <span className="font-serif text-[21px] font-semibold leading-none tracking-[-0.01em] text-foreground">
        YearNest
      </span>
    </Link>
  )
}

export function Avatar({ showName = true }: { showName?: boolean }) {
  return (
    <button
      type="button"
      className="flex items-center gap-[6px] text-[15px] text-ink-soft transition-colors hover:text-foreground"
      aria-label="Account: Jane D."
    >
      <Image
        src="/images/avatar-jane.png"
        alt=""
        width={24}
        height={24}
        className="size-6 rounded-full"
      />
      {showName && <span>Jane D.</span>}
    </button>
  )
}

export function SiteHeader() {
  const [active, setActive] = useState<(typeof NAV_ITEMS)[number]>('Forest View')
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-30 border-b border-border bg-chrome">
      <div className="grid h-14 grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:h-[59px] lg:pl-[31px] lg:pr-[35px]">
        <Logo />

        <nav aria-label="Primary" className="hidden h-full items-stretch gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = item === active
            return (
              <a
                key={item}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  setActive(item)
                }}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex items-center text-[15px] transition-colors',
                  isActive ? 'font-semibold text-foreground' : 'text-ink-soft hover:text-foreground',
                )}
              >
                {item}
                <span
                  aria-hidden
                  className={cn(
                    'absolute left-1/2 top-[42px] size-[5px] -translate-x-1/2 rounded-full bg-sage transition-all duration-300',
                    isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    'absolute -bottom-px -inset-x-2 h-[2px] origin-center rounded-full bg-sage transition-transform duration-300',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center justify-end gap-4 lg:gap-0">
          <button
            type="button"
            className="hidden items-center gap-[9px] text-[15px] text-ink-soft transition-colors hover:text-foreground md:flex"
          >
            <Search className="size-[13px] stroke-[2.2]" aria-hidden />
            <span className="hidden lg:inline">Search</span>
            <span className="sr-only lg:hidden">Search</span>
          </button>
          <a
            href="#"
            className="hidden text-[15px] text-ink-soft transition-colors hover:text-foreground lg:ml-[27px] lg:inline"
          >
            Settings
          </a>
          <button
            type="button"
            className="relative text-ink-soft transition-colors hover:text-foreground lg:ml-6"
            aria-label="Notifications"
          >
            <Bell className="size-[14px] stroke-[1.8]" aria-hidden />
          </button>
          <div className="hidden sm:block lg:hidden">
            <Avatar showName={false} />
          </div>
          <div className="hidden lg:ml-[22px] lg:block">
            <Avatar />
          </div>
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-secondary md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          'grid overflow-hidden border-t border-border bg-chrome transition-[grid-template-rows,opacity] duration-300 md:hidden',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] border-transparent opacity-0',
        )}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  setActive(item)
                  setOpen(false)
                }}
                className={cn(
                  'flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px]',
                  item === active ? 'bg-secondary font-semibold text-foreground' : 'text-ink-soft',
                )}
              >
                {item}
                {item === active && <span className="size-[5px] rounded-full bg-sage" aria-hidden />}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-border px-3 pt-3 text-[15px] text-ink-soft">
              <button type="button" className="flex items-center gap-2">
                <Search className="size-4" aria-hidden /> Search
              </button>
              <a href="#">Settings</a>
              <Avatar />
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
