import { createMemo, createSignal } from 'solid-js'
import { getContent } from '../../lib/content'
import { invoke } from '../../lib/ipc'
import { useNow } from '../../ui'
import { skinImage } from '../tools/gear'

// item type ids used by the store
export const TYPE = {
  skin: 'e7c63390-eda7-46e0-bb7a-a6abdacd2433',
  buddy: 'dd3bf334-87f3-40bd-b043-682a57a8dc3a',
  spray: 'd5f120f8-ff8c-4aac-92ea-f2b5acbe9475',
  card: '3f296c07-64c3-494c-923b-fe692a4fa1bd',
  title: 'de7caa6b-adf7-4588-bbd1-143831e786c6',
}
export const CUR = { vp: '85ad13f7-3d1b-5128-9eb2-7cd8ee0b5741', rad: 'e59aa87c-4cbf-517a-5983-6e81511be9b7', kc: '85ca954a-41f2-ce94-9b45-8ca3dd39a00d' }

let promise
// loads everything needed to resolve item ids into { name, icon, kind, tier, skin } once
function load() {
  if (!promise) {
    const get = p => getContent(p).catch(() => [])
    const extra = invoke('store:names').catch(() => null)
    promise = Promise.all([...['weapons/skins', 'buddies/levels', 'sprays', 'playercards', 'playertitles', 'contenttiers', 'bundles', 'currencies', 'agents?isPlayableCharacter=true'].map(get), extra]).then(
      ([skins, buddies, sprays, cards, titles, tiers, bundles, currencies, agents, names]) => {
        const items = new Map()
        const tierMap = Object.fromEntries(tiers.map(t => [t.uuid, t]))
        for (const s of skins) {
          const tier = tierMap[s.contentTierUuid]
          const icon = skinImage(s)
          const base = { name: s.displayName, icon, kind: 'skin', tier, skin: s }
          items.set(s.uuid, base)
          for (const l of s.levels || []) items.set(l.uuid, base)
          for (const c of s.chromas || []) items.set(c.uuid, { ...base, name: c.displayName, icon: c.fullRender || c.displayIcon || icon })
        }
        for (const b of buddies) items.set(b.uuid, { name: b.displayName, icon: b.displayIcon, kind: 'buddy' })
        for (const s of sprays) items.set(s.uuid, { name: s.displayName, icon: s.fullTransparentIcon || s.displayIcon, kind: 'spray' })
        for (const c of cards) items.set(c.uuid, { name: c.displayName, icon: c.displayIcon, wide: c.wideArt, large: c.largeArt, kind: 'card' })
        for (const t of titles) items.set(t.uuid, { name: t.titleText || t.displayName, kind: 'title' })
        for (const c of currencies) items.set(c.uuid, { name: c.displayName, icon: c.displayIcon, kind: 'currency' })
        for (const a of agents) items.set(a.uuid, { name: a.displayName, icon: a.displayIcon, kind: 'agent', agent: a })
        const bundleMap = Object.fromEntries(bundles.map(b => [b.uuid, b]))
        // valorant-api.com wins; the website's names file only fills what it doesn't have yet
        for (const [id, name] of Object.entries(names?.items || {})) if (!items.has(id)) items.set(id, { name })
        for (const [id, name] of Object.entries(names?.bundles || {})) if (!bundleMap[id]) bundleMap[id] = { displayName: name }
        return { items, bundles: bundleMap, tiers: tierMap, agents }
      })
  }
  return promise
}

let loaded = null
const [catSig, setCat] = createSignal(null)
// accessor for the shared catalog (null until loaded)
export function useCatalog() {
  if (!loaded) loaded = load().then(c => { setCat(c); return c })
  return catSig
}

// picks the active season battle pass from the contracts list
export const pickPass = contracts => (contracts || []).filter(c => c.type === 'Season').sort((a, b) => b.progressionLevel - a.progressionLevel)[0] || null

// maps battle pass reward types to catalog ids
export const rewardItem = (cat, r) => (r && cat?.items.get(r.uuid)) || null

export const fmt = n => (n ?? 0).toLocaleString()

export function fmtDuration(s) {
  s = Math.max(0, Math.floor(s))
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60
  if (d > 0) return `${d}d ${h}h ${m}m`
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(sec).padStart(2, '0')}s`
  return `${m}m ${String(sec).padStart(2, '0')}s`
}

// Live countdown (accessor) from a "seconds left" snapshot; `secondsLeft` is an accessor
export function useCountdown(secondsLeft) {
  const now = useNow()
  const snap = createMemo(() => ({ s: secondsLeft(), t: Date.now() }))
  return () => {
    const { s, t } = snap()
    if (s == null) return null
    return Math.max(0, s - Math.max(0, now() - t) / 1000)
  }
}
