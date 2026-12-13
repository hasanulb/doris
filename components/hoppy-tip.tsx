import Image from 'next/image'
import type { ReactNode } from 'react'

export function HoppyTip({ image, title, children }: { image: string; title: string; children: ReactNode }) {
  return (
    <aside className="geo030-hoppy">
      <Image src={image} alt="" width={160} height={240} className="geo030-hoppy-image" />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </aside>
  )
}
