import { useSyncExternalStore } from 'react'

// показать кубышку: localStorage.setItem('sbornitsa-stash', 'true') и обновить страницу
const STASH_KEY = 'sbornitsa-stash'

const subscribe = () => () => {}

export const useStashFlag = () =>
  useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STASH_KEY) === 'true',
    () => false
  )
