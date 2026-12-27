import { useEffect, useRef, useState } from 'react'

/** Runs a request with loading and error state. Ignores the result if the screen has closed. */
export function useRequest() {
  const [pending, setPending] = useState<string | null>(null)
  const [error, setError] = useState('')
  const open = useRef(true)

  useEffect(() => {
    open.current = true
    return () => {
      open.current = false
    }
  }, [])

  /** `label` tells apart several buttons on one screen. */
  async function run(request: () => Promise<unknown>, onDone: () => void, label = 'submit') {
    if (pending) return
    setPending(label)
    setError('')
    try {
      await request()
      if (open.current) onDone()
    } catch (cause) {
      if (open.current) setError(cause instanceof Error ? cause.message : 'Something went wrong. Try again.')
    } finally {
      if (open.current) setPending(null)
    }
  }

  return { pending, error, setError, run }
}
