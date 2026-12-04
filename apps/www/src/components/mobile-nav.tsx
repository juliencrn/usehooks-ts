import * as React from 'react'

import * as Dialog from '@radix-ui/react-dialog'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMediaQuery } from 'usehooks-ts'

import { Close, Logo } from '@/components/ui/icons'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import type { MainNavItem } from '@/types'

type MobileNavProps = {
  items: MainNavItem[]
  children?: React.ReactNode
}

export function MobileNav({ items, children }: MobileNavProps) {
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()
  const isDesktop = useMediaQuery('(min-width: 768px)', {
    initializeWithValue: false,
  })

  React.useEffect(() => {
    setOpen(false)
  }, [pathname, isDesktop])

  // Close on same-page links too, including links provided by the docs sidebar.
  function closeOnLinkClick(event: React.MouseEvent<HTMLDivElement>) {
    if (
      !(event.target instanceof Element) ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const link = event.target.closest<HTMLAnchorElement>('a[href]')
    const href = link?.getAttribute('href')

    if (
      link &&
      href &&
      href !== '#' &&
      (!link.target || link.target === '_self')
    ) {
      setOpen(false)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="flex items-center space-x-2 md:hidden">
        <Logo />
        <span className="font-bold">Menu</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80" />
        <Dialog.Content
          aria-describedby={undefined}
          onClick={closeOnLinkClick}
          className="fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col p-4 sm:p-6"
        >
          <Dialog.Title className="sr-only">Mobile navigation</Dialog.Title>
          <div className="flex min-h-0 flex-col rounded-md bg-popover text-popover-foreground shadow-md">
            <div className="relative p-4 pr-12">
              <Dialog.Close
                aria-label="Close menu"
                className="absolute right-3 top-3 rounded-md p-1"
              >
                <Close />
              </Dialog.Close>
              <Link href="/" className="flex items-center space-x-2">
                <Logo />
                <span className="font-bold">{siteConfig.name}</span>
              </Link>
            </div>
            <div className="space-y-6 overflow-y-auto overscroll-contain p-4 pt-2">
              <nav className="grid grid-flow-row auto-rows-max text-sm">
                {items.map((item, index) => (
                  <Link
                    key={index}
                    href={item.disabled ? '#' : item.href}
                    className={cn(
                      'flex w-full items-center rounded-md p-2 text-sm font-medium hover:underline',
                      item.disabled && 'cursor-not-allowed opacity-60',
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
              {children}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
