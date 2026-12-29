'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

export type Item = {
  href: string
  children: React.ReactNode
}

interface Props {
  items: Item[]
  locale: string
}
export function AppSidebarItems({ items, locale }: Props) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  // из подходящих пунктов активен самый длинный: на /transactions/all не горит /transactions
  const activeHref = items
    .map(item => item.href)
    .filter(href => `${pathname}/`.startsWith(`/${locale}${href}/`))
    .sort((a, b) => b.length - a.length)[0]

  return (
    <SidebarMenu>
      {items.map(item => {
        const href = `/${locale}${item.href}`
        const isActive = item.href === activeHref

        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
            >
              <Link
                href={href}
                onClick={() => setOpenMobile(false)}
              >
                {item.children}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}
