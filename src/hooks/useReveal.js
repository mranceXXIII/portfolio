import { useEffect, useRef } from 'react'

/**
 * Adds the `visible` class to every `.reveal` element when it scrolls
 * into the viewport (progressive enhancement — CSS handles the animation).
 */
export default function useReveal() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current ?? document
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    // Re-scan when the DOM changes so content added after mount (e.g. live
    // GitHub project cards) is observed too — observing twice is a no-op.
    const scan = () =>
      root.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el))
    scan()
    const mutations = new MutationObserver(scan)
    mutations.observe(root, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  return rootRef
}
