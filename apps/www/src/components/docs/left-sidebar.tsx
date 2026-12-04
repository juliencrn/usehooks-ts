'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn, mapHookToNavLink } from '@/lib/utils'
import type { BaseHook, SidebarNavItem } from '@/types'

type DocsSidebarNavProps = {
  items: SidebarNavItem[]
  hooks: BaseHook[]
  mobile?: boolean
}

export function LeftSidebar({ items, hooks, mobile }: DocsSidebarNavProps) {
  const pathname = usePathname()
  const sections = [
    ...items,
    { title: 'Hooks', items: hooks.map(mapHookToNavLink) },
  ]

  return (
    <nav
      aria-label="Documentation"
      className={
        mobile
          ? undefined
          : 'sticky top-16 z-30 hidden h-[calc(100vh-4rem-1px)] w-full shrink-0 overflow-y-auto border-r py-6 pr-2 md:block lg:py-10'
      }
    >
      {sections.map((item, index) => (
        <div key={index} className={'pb-8'}>
          <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-medium">
            {item.title}
          </h4>
          {item.items ? (
            <NavItems items={item.items} pathname={pathname} />
          ) : null}
        </div>
      ))}
    </nav>
  )
}

type NavItemsProps = {
  items: SidebarNavItem[]
  pathname: string | null
}

function NavItems({ items, pathname }: NavItemsProps) {
  return items?.length ? (
    <div className="grid grid-flow-row auto-rows-max text-sm">
      {items.map((item, index) =>
        !item.disabled && item.href ? (
          <Link
            key={index}
            href={item.href}
            aria-current={pathname === item.href ? 'page' : undefined}
            className={cn(
              'flex w-full items-center rounded-md p-2 hover:underline',
              {
                'bg-muted': pathname === item.href,
              },
            )}
            target={item.external ? '_blank' : ''}
            rel={item.external ? 'noreferrer' : ''}
          >
            {item.title}
          </Link>
        ) : (
          <span
            key={index}
            className="flex w-full cursor-not-allowed items-center rounded-md p-2 opacity-60"
          >
            {item.title}
          </span>
        ),
      )}
    </div>
  ) : null
}
