import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)
const KEY = 'mirellix-brief'

export function BriefProvider({ children }) {
  const [items, setItems] = useState([])
  const [ready, setReady] = useState(false)
  useEffect(() => {
    try { setItems(JSON.parse(sessionStorage.getItem(KEY)) || []) } catch { /* storage unavailable */ }
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try { sessionStorage.setItem(KEY, JSON.stringify(items)) } catch { /* storage unavailable */ }
  }, [items, ready])
  const toggle = (slug) => setItems((v) => (v.includes(slug) ? v.filter((s) => s !== slug) : [...v, slug]))
  return <Ctx.Provider value={{ items, toggle, clear: () => setItems([]) }}>{children}</Ctx.Provider>
}
export const useBrief = () => useContext(Ctx)
