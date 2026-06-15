import { useState, useEffect, useRef } from 'react'

export function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    const numeric = parseFloat(String(target).replace(/,/g, ''))
    if (isNaN(numeric)) { setValue(target); return }

    const start = performance.now()
    const step = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * numeric

      if (String(target).includes(',')) {
        setValue(Math.floor(current).toLocaleString('en'))
      } else if (String(target).includes('.')) {
        setValue(current.toFixed(1))
      } else {
        setValue(Math.floor(current))
      }

      if (progress < 1) rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])

  return value
}
