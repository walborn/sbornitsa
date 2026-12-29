import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from '@/components/ui/avatar'
import { AppHeader } from '@/components/utils/app-header'
import { fetchTranslations } from '@/components/utils/fetch-translations'
import { fetchFamilies, fetchTransactionCategories, fetchTransactions } from '@/lib/api'
import { getUserById } from '@/lib/api/users'
import type { Family, Transaction, TransactionCategory } from '@/lib/schemas'
import { createMetadata } from '@/lib/seo/metadata'
import { format } from '@/lib/tools/time'
import { arrayToObjectById, cn } from '@/lib/utils'

interface Props {
  params: Promise<{ locale: 'ru' | 'en' }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'navigation' })

  return createMetadata({
    title: t('allTransactions'),
    description: t('allTransactions'),
    path: '/transactions/all',
    locale,
  })
}

const party = ({ name, bank, message }: NonNullable<Transaction['target']>) =>
  [name, bank, message].filter(Boolean).join(', ')

export default async function AllTransactionsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await fetchTranslations({
    navigation: 'navigation',
    shared: 'shared',
    transaction: 'pages.transaction',
  })

  if (!t) return notFound()

  const transactions = await fetchTransactions()
  const families: Record<string, Family> = arrayToObjectById(await fetchFamilies())
  const categories: Record<string, TransactionCategory> = arrayToObjectById(
    await fetchTransactionCategories()
  )

  return (
    <>
      <AppHeader>{t.navigation('allTransactions')}</AppHeader>

      <ul className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        {transactions.map(transaction => {
          const { id, name, description, value, timestamp, target, source, kids } = transaction
          const category = categories[transaction.category]
          const teacher = transaction.teacher && getUserById(transaction.teacher)
          const participants = Object.entries(transaction.families)
            .filter(([, weight]) => weight)
            .map(([familyId]) => families[familyId])

          return (
            <li key={id}>
              <Link
                href={`/${locale}/transactions/${id}`}
                className="-m-2 flex gap-4 rounded-lg p-2 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <Image
                  src={category.icon}
                  className="h-8 w-8 flex-none rounded-full bg-gray-200"
                  alt={category.name}
                  width={32}
                  height={32}
                />
                <div className="min-w-0 flex-1 text-xs text-gray-500">
                  <div className="text-sm text-foreground">{name}</div>
                  {description !== name && <div>{description}</div>}
                  <div>{category.name}</div>
                  <div>{format(timestamp)}</div>
                  {teacher && (
                    <div>
                      <span className="capitalize">{t.shared('teacher')}</span>: {teacher.name}
                    </div>
                  )}
                  {target && (
                    <div>
                      <span className="capitalize">{t.transaction('target')}</span>: {party(target)}
                    </div>
                  )}
                  {source && (
                    <div>
                      <span className="capitalize">{t.transaction('source')}</span>: {party(source)}
                    </div>
                  )}
                  <AvatarGroup className="mt-2 flex-wrap -space-x-1 gap-y-2">
                    {participants.map(family => {
                      const count = kids?.filter(kid => family.children.includes(kid)).length ?? 0
                      return (
                        <Avatar
                          key={family.id}
                          title={family.name[locale]}
                          className="overflow-visible"
                        >
                          <AvatarImage
                            src={family.avatar}
                            alt={family.name[locale]}
                            className="rounded-full"
                          />
                          <AvatarFallback className="text-[10px]">
                            {family.name[locale].slice(0, 3)}
                          </AvatarFallback>
                          {count > 1 && (
                            <AvatarBadge className="-right-1 -bottom-1 text-[9px] leading-none group-data-[size=default]/avatar:h-3.5 group-data-[size=default]/avatar:w-auto group-data-[size=default]/avatar:min-w-3.5 group-data-[size=default]/avatar:px-0.5">
                              +{count - 1}
                            </AvatarBadge>
                          )}
                        </Avatar>
                      )
                    })}
                  </AvatarGroup>
                </div>
                <div
                  className={cn(
                    'text-base whitespace-nowrap tabular-nums',
                    value > 0 && 'text-green-500'
                  )}
                >
                  {value > 0 ? `+${value}` : value}
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
