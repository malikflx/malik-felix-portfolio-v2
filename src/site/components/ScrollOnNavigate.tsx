import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// In-site links swap the page without a reload, so the browser keeps the old
// scroll position. Start new pages at the top, or at their #section. Back,
// Forward and jumps within a page are left to the browser.
export default function ScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  const navigation = useNavigationType()

  useEffect(() => {
    if (navigation !== 'PUSH') return
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, navigation])

  return null
}
