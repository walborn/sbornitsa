'use client'

import { use } from 'react'

import { useTranslations } from 'next-intl'

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { Family, FamilyTransaction } from '@/lib/schemas'
import { useFamily } from '@/lib/store/auth.store'

interface Props {
  familyTransactionsPromise: Promise<FamilyTransaction[]>
  familyId?: Family['id'] // по умолчанию своя семья
}

export default function Balance({ familyTransactionsPromise, familyId }: Props) {
  const ownId = useFamily()?.id
  const id = familyId ?? ownId
  const t = useTranslations('shared')
  const familyTransactions = use(familyTransactionsPromise)

  if (!id) return null

  const balance = familyTransactions
    .filter(({ family }) => family === id)
    .reduce((acc, { value }) => acc + value, 0)

  return (
    <Card>
      <CardHeader className="justify-items-center text-center">
        <CardTitle className="capitalize">{t('balance')}</CardTitle>
        <CardDescription className="text-3xl font-semibold text-foreground tabular-nums">
          {balance}
        </CardDescription>
      </CardHeader>
    </Card>
  )
}
