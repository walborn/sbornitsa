'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar'
import { useStashFlag } from '@/hooks/use-stash-flag'

export type Item = {
  href: string
  children: React.ReactNode
  stash?: true // виден только с флагом кубышки
}

interface Props {
  items: Item[]
  locale: string
}
export function AppSidebarItems({ items, locale }: Props) {
  const pathname = usePathname()
  const stashFlag = useStashFlag()

  return (
    <SidebarMenu>
      {items
        .filter(item => stashFlag || !item.stash)
        .map(item => {
          const href = `/${locale}${item.href}`
          const isActive = pathname === href || (item.href !== '/' && pathname.startsWith(href))

          return (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive}
              >
                <Link href={href}>{item.children}</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        })}
    </SidebarMenu>
  )
}
