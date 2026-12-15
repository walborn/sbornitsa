import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import StashGate from '@/components/shared/stash-gate'
import { TransactionCard } from '@/components/shared/transaction-card'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppHeader } from '@/components/utils/app-header'
import { fetchTranslations } from '@/components/utils/fetch-translations'
import { fetchTransactionCategories } from '@/lib/api'
import { fetchStashTransactions } from '@/lib/api/transactions'
import type { TransactionCategory } from '@/lib/schemas'
import { createMetadata } from '@/lib/seo/metadata'
import { arrayToObjectById } from '@/lib/utils'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return createMetadata({
    title: t('navigation.stash'),
    description: t('pages.stash.description'),
    path: '/stash',
    locale,
  })
}

export default async function StashPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await fetchTranslations({
    navigation: 'navigation',
    shared: 'shared',
    stash: 'pages.stash',
  })

  if (!t) return notFound()

  const transactions = await fetchStashTransactions()
  const categories: Record<string, TransactionCategory> = arrayToObjectById(
    await fetchTransactionCategories()
  )
  const balance = transactions.reduce((sum, { value }) => sum + value, 0)

  return (
    <StashGate>
      <AppHeader>{t.navigation('stash')}</AppHeader>

      <Card>
        <CardHeader>
          <CardTitle className="capitalize">{t.shared('balance')}</CardTitle>
          <CardDescription className="text-2xl">{balance}</CardDescription>
        </CardHeader>
      </Card>

      <section className="mt-4 flex flex-col gap-4">
        {transactions.map(({ id, name, description, category, value, timestamp }) => (
          <Link
            key={id}
            href={`/${locale}/transactions/${id}`}
            className="-m-2 rounded-lg p-2 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <TransactionCard
              icon={{ src: categories[category].icon, alt: categories[category].name }}
              name={name}
              description={description}
              category={t.stash(value > 0 ? 'in' : 'out')}
              timestamp={timestamp}
              value={value}
            />
          </Link>
        ))}
      </section>
    </StashGate>
  )
}
