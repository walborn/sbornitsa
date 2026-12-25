'use client'

import { useFamily } from '@/lib/store/auth.store'

export default function BalanceGate({ children }: { children: React.ReactNode }) {
  return useFamily()?.id === 'yuzhakovs' ? children : null
}
