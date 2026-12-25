'use client'

import type { Family } from '@/lib/schemas'
import { useFamily } from '@/lib/store/auth.store'

interface Props {
  familyId: Family['id']
  children: React.ReactNode
}

// свой баланс видит каждая семья, чужие — только yuzhakovs
export default function BalanceGate({ familyId, children }: Props) {
  const currentId = useFamily()?.id

  return currentId === familyId || currentId === 'yuzhakovs' ? children : null
}
