import { Suspense } from 'react'

import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import Balance from '@/components/shared/balance'
import FamilyCard from '@/components/shared/family-card'
import { BalanceSkeleton } from '@/components/shared/skeletons/transactions'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { AppHeader } from '@/components/utils/app-header'
import { fetchTranslations } from '@/components/utils/fetch-translations'
import { fetchFamilies, fetchFamilyById } from '@/lib/api'
import { fetchFamilyTransactions } from '@/lib/api/transactions'
import type { Family } from '@/lib/schemas'
import { absoluteUrl } from '@/lib/seo/config'
import { createMetadata } from '@/lib/seo/metadata'

interface Props {
  params: Promise<{ locale: string; id: Family['id'] }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'pages.families' })

  return createMetadata({
    title: t('title'),
    description: t('description'),
    path: `/${locale}/families`,
    locale,
    images: [
      {
        url: absoluteUrl('/icons/metadata/apple-touch-icon.png'),
        width: 512,
        height: 512,
        alt: t('title'),
      },
    ],
  })
}

export async function generateStaticParams() {
  return await fetchFamilies()
}

export default async function FamilyPage({ params }: Props) {
  const props = await params
  const { locale } = await params
  setRequestLocale(locale)

  const familyPromise = fetchFamilyById(props.id as Family['id'])
  const familyTransactionsPromise = fetchFamilyTransactions()
  const family = await familyPromise

  const t = await fetchTranslations({
    navigation: 'navigation',
  })

  if (!t) return notFound()

  // We don't await family here to avoid blocking
  // But we need to handle 404 if family doesn't exist?
  // UserCard pattern handled it inside component or let it render null.
  // We can also just let Suspense handle it or await it inside component.

  return (
    <>
      <AppHeader>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link href={`/${locale}/families`}>{t.navigation('families')}</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{family?.name[locale as 'ru' | 'en']}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </AppHeader>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <Suspense
          fallback={
            <div className="animate-pulse space-y-4">
              <div className="h-40 rounded-lg bg-gray-200" />
              <div className="h-40 rounded-lg bg-gray-200" />
            </div>
          }
        >
          <FamilyCard
            locale={locale}
            familyPromise={familyPromise}
          />
        </Suspense>

        <Suspense fallback={<BalanceSkeleton />}>
          <Balance
            familyId={props.id}
            familyTransactionsPromise={familyTransactionsPromise}
          />
        </Suspense>

        <Button
          asChild
          variant="outline"
          className="mt-4 self-center"
        >
          <Link href={`/${locale}/transactions/${props.id}`}>{t.navigation('transactions')}</Link>
        </Button>
      </div>
    </>
  )
}
