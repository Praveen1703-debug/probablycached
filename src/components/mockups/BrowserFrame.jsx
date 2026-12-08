import { useLayoutEffect, useRef, useState } from 'react'

export const FRAME_W = 720
export const FRAME_H = 470

/**
 * A CSS-built browser window. Content is authored at a fixed 720×470 size and scaled
 * to fit its container, so mockups look identical at every breakpoint (no layout shift).
 */
export default function BrowserFrame({ url, children, className = '', label }) {
  const wrap = useRef(null)
  const [scale, setScale] = useState(0.5)

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const update = () => setScale(el.clientWidth / FRAME_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={wrap}
      role="img"
      aria-label={label}
      className={`relative w-full overflow-hidden rounded-[14px] border border-forest/15 bg-white ${className}`}
      style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}
    >
      <div style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})`, transformOrigin: 'top left' }} aria-hidden="true">
        <div className="flex h-[34px] items-center gap-2 border-b border-forest/10 bg-[#efeee6] px-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-forest/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-forest/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-forest/20" />
          <span className="ml-3 flex h-5 w-64 items-center rounded-full bg-white px-3 text-[10px] font-semibold text-forest/45">{url}</span>
        </div>
        <div className="relative h-[436px] w-full overflow-hidden">{children}</div>
      </div>
    </div>
  )
}
