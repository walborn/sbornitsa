'use client'

import { use, useMemo } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import { useLocale } from 'next-intl'

import { TransactionCard } from '@/components/shared/transaction-card'
import { Button } from '@/components/ui/button'
import type { Family, FamilyTransaction, Transaction, TransactionCategory } from '@/lib/schemas'
import { useFamily } from '@/lib/store/auth.store'
import {
  useFilterHydrated,
  useSelectedCategoryIds,
  useToggleCategory,
} from '@/lib/store/filter.store'

interface Props {
  transactionsPromise: Promise<Record<Transaction['id'], Transaction>>
  familyTransactionsPromise: Promise<FamilyTransaction[]>
  transactionCategoriesPromise: Promise<Record<string, TransactionCategory>>
  familyId?: Family['id'] // по умолчанию своя семья
}

export default function TransactionsList({
  transactionsPromise,
  familyTransactionsPromise,
  transactionCategoriesPromise,
  familyId,
}: Props) {
  const locale = useLocale()
  const ownId = useFamily()?.id
  const id = familyId ?? ownId
  const transactions = use(transactionsPromise)
  const familyTransactions = use(familyTransactionsPromise)
  const categories = use(transactionCategoriesPromise)

  const selectedCategoryIds = useSelectedCategoryIds()
  const toggleCategory = useToggleCategory()
  const hydrated = useFilterHydrated()

  const currentFamilyTransactions = useMemo(
    () => familyTransactions.filter(({ family }) => family === id),
    [familyTransactions, id]
  )

  const categoryTotals = useMemo(() => {
    const totals: Record<string, number> = {}
    for (const { transaction, value } of currentFamilyTransactions) {
      const { category } = transactions[transaction]
      totals[category] = (totals[category] || 0) + value
    }
    return totals
  }, [currentFamilyTransactions, transactions])

  if (!(id && hydrated)) return null

  const handleToggleCategory = (categoryId: string) => {
    toggleCategory(categoryId)
  }

  const selectedCategoriesSet = new Set(selectedCategoryIds)

  let values: Transaction[] = currentFamilyTransactions.map(({ transaction, value }) => ({
    ...transactions[transaction],
    value,
  }))

  if (selectedCategoriesSet.size) {
    values = values.filter(t => selectedCategoriesSet.has(t.category))
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-1">
        {Object.values(categories).map(category => (
          <Button
            key={category.id}
            className="flex cursor-pointer items-center gap-2"
            variant={selectedCategoriesSet.has(category.id) ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => handleToggleCategory(category.id)}
          >
            <Image
              src={category.icon}
              alt={category.name}
              width={16}
              height={16}
            />
            {category.name}
            <div className="text-muted-foreground tabular-nums">
              {categoryTotals[category.id] || 0}
            </div>
          </Button>
        ))}
      </div>
      {values.map(({ id, name, category: categoryId, description, timestamp, value }) => {
        const category = categories[categoryId]
        return (
          <Link
            key={id}
            href={`/${locale}/transactions/${id}`}
            className="-m-2 rounded-lg p-2 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <TransactionCard
              icon={{ src: category.icon, alt: category.name }}
              name={name}
              description={description}
              category={category.name}
              timestamp={timestamp}
              value={value}
            />
          </Link>
        )
      })}
    </div>
  )
}
