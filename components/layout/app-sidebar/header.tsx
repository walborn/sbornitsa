'use client'

import Image from 'next/image'
import Link from 'next/link'

import { useLocale } from 'next-intl'

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

export function AppSidebarHeader() {
  const locale = useLocale()
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            asChild
          >
            <Link
              href={`/${locale}/profile`}
              onClick={() => setOpenMobile(false)}
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-md border bg-sidebar-accent p-2">
                <Image
                  // className="invert"
                  src="/metadata/favicon.svg"
                  alt="Logo image"
                  width={24}
                  height={24}
                  priority
                />
              </div>
              <div>Sbornitsa</div>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  )
}
