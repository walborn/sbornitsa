'use client'

import { useStashFlag } from '@/hooks/use-stash-flag'

export default function StashGate({ children }: { children: React.ReactNode }) {
  return useStashFlag() ? children : null
}
