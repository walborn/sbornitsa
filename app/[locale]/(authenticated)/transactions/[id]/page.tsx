import { Suspense } from 'react'

import Link from 'next/link'
import { notFound } from 'next/navigation'

import { setRequestLocale } from 'next-intl/server'

import Balance from '@/components/shared/balance'
import { BalanceSkeleton, TransactionsSkeleton } from '@/components/shared/skeletons/transactions'
import TransactionDetails from '@/components/shared/transaction-details'
import TransactionsList from '@/components/shared/transactions-list'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { AppHeader } from '@/components/utils/app-header'
import { fetchTranslations } from '@/components/utils/fetch-translations'
import {
  fetchFamilies,
  fetchFamilyById,
  fetchTransactionById,
  fetchTransactionCategories,
  fetchTransactions,
} from '@/lib/api'
import { fetchFamilyTransactions } from '@/lib/api/transactions'
import type { Family, Transaction } from '@/lib/schemas'
import { createMetadata } from '@/lib/seo/metadata'
import { arrayToObjectById } from '@/lib/utils'

interface Props {
  // id транзакции или семьи: для семьи показываем список её транзакций
  params: Promise<{ locale: 'ru' | 'en'; id: Transaction['id'] | Family['id'] }>
}

export async function generateMetadata({ params }: Props) {
  const { locale, id } = await params
  const transaction = await fetchTransactionById(id)
  const family = await fetchFamilyById(id as Family['id'])

  return createMetadata({
    title: transaction?.name ?? family?.name[locale] ?? id,
    description: transaction?.description ?? id,
    path: `/transactions/${id}`,
    locale,
  })
}

export async function generateStaticParams() {
  const transactions = await fetchTransactions()
  const families = await fetchFamilies()
  return [...transactions, ...families].map(({ id }) => ({ id }))
}

export default async function TransactionPage({ params }: Props) {
  const { locale, id } = await params
  setRequestLocale(locale)

  const t = await fetchTranslations({
    navigation: 'navigation',
  })

  if (!t) return notFound()

  const family = await fetchFamilyById(id as Family['id'])

  if (family) {
    const familyTransactionsPromise = fetchFamilyTransactions()

    return (
      <>
        <AppHeader>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <Link href={`/${locale}/families/${family.id}`}>{family.name[locale]}</Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{t.navigation('transactions')}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </AppHeader>

        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
          <Suspense fallback={<BalanceSkeleton />}>
            <Balance
              familyId={family.id}
              familyTransactionsPromise={familyTransactionsPromise}
            />
          </Suspense>

          <section className="mt-4 flex flex-col gap-4">
            <Suspense fallback={<TransactionsSkeleton />}>
              <TransactionsList
                familyId={family.id}
                transactionsPromise={fetchTransactions().then(arrayToObjectById)}
                familyTransactionsPromise={familyTransactionsPromise}
                transactionCategoriesPromise={fetchTransactionCategories().then(arrayToObjectById)}
              />
            </Suspense>
          </section>
        </div>
      </>
    )
  }

  const transaction = await fetchTransactionById(id)

  if (!transaction) return notFound()

  const shares = (await fetchFamilyTransactions()).filter(share => share.transaction === id)

  return (
    <>
      <AppHeader>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link href={`/${locale}/transactions`}>{t.navigation('allTransactions')}</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{transaction.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </AppHeader>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <TransactionDetails
          locale={locale}
          transaction={transaction}
          shares={shares}
        />
      </div>
    </>
  )
}
