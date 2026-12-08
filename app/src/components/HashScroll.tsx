import { useEffect } from 'react'

/** React mounts after the browser's initial hash jump, so scroll to the URL hash once the page exists. */
export function HashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (id) document.getElementById(id)?.scrollIntoView()
    }
    scrollToHash()
    // Images and fonts can still change the layout after mount, so scroll again once they are in.
    let cancelled = false
    const again = () => {
      if (!cancelled) scrollToHash()
    }
    window.addEventListener('load', again)
    void document.fonts.ready.then(again)
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      cancelled = true
      window.removeEventListener('load', again)
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [])
  return null
}
