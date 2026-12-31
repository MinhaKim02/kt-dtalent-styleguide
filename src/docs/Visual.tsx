import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@fe/lib/cn'

// 글로만 설명하던 내용을 그림으로 보여 주는 조각들

const base = import.meta.env.BASE_URL

// 서비스 실제 화면 캡처. 목업 데이터로 찍었다(public/screens)
export function Screen({ src, alt, caption, phone, className }: { src: string; alt: string; caption?: ReactNode; phone?: boolean; className?: string }) {
  return (
    <figure className={cn('m-0 flex flex-col gap-2', className)}>
      <a
        href={`${base}screens/${src}`}
        target="_blank"
        rel="noreferrer"
        className={cn('block overflow-hidden bg-surface ring-1 ring-line-subtle transition-shadow hover:ring-line', phone ? 'rounded-xl' : 'rounded-lg')}
      >
        <img src={`${base}screens/${src}`} alt={alt} loading="lazy" className="block h-auto w-full" />
        <span className="sr-only">새 탭에서 크게 보기</span>
      </a>
      {caption && <figcaption className="text-caption text-ink-3">{caption}</figcaption>}
    </figure>
  )
}

// 화면 캡처 위에 번호를 찍고 아래에 설명을 붙인다. top은 그림 높이 기준 %
export function Annotated({ src, alt, marks }: { src: string; alt: string; marks: { top: number; title: string; text: ReactNode }[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start">
      <div className="relative overflow-hidden rounded-lg bg-surface ring-1 ring-line-subtle">
        <img src={`${base}screens/${src}`} alt={alt} loading="lazy" className="block h-auto w-full" />
        {marks.map((m, i) => (
          <span
            key={m.title}
            aria-hidden
            className="absolute left-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-caption font-semibold text-on-action tabular-nums shadow-2"
            style={{ top: `${m.top}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="m-0 flex list-none flex-col gap-5 p-0">
        {marks.map((m, i) => (
          <li key={m.title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-caption font-semibold text-on-action tabular-nums">
              {i + 1}
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-label">{m.title}</span>
              <span className="text-body text-ink-2">{m.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

// 이렇게 / 이렇게 쓰지 않음. 예시는 실제 컴포넌트로 그린다
export function DoDont({ rule, yes, no, note, noWhy }: { rule: string; yes: ReactNode; no: ReactNode; note?: ReactNode; noWhy?: ReactNode }) {
  return (
    <figure className="m-0 flex flex-col gap-4">
      <figcaption className="text-label">{rule}</figcaption>
      <div className="grid gap-x-4 gap-y-6 md:grid-cols-2">
        <Example good>{yes}</Example>
        <Example why={noWhy}>{no}</Example>
      </div>
      {note && <p className="m-0 text-caption text-ink-3">{note}</p>}
    </figure>
  )
}

// 예시 화면 아래에 색 막대와 Do, Don't를 단다(Carbon, Polaris와 같은 형식). 아이콘과 색 바탕 카드는 쓰지 않는다.
// 예시는 inert라 눌리지 않고 스크린 리더도 건너뛴다. 대신 예시의 글자를 읽어 sr-only로 한 번 더 둔다
function Example({ good, why, children }: { good?: boolean; why?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [text, setText] = useState('')
  useEffect(() => setText(ref.current?.textContent?.trim() ?? ''), [children])
  return (
    <div className="flex flex-col">
      <div ref={ref} inert className="flex min-h-24 flex-wrap items-center gap-2 rounded-t-md bg-canvas px-6 py-6 text-body text-ink">
        {children}
      </div>
      {text && <span className="sr-only">예시: {text}</span>}
      <div aria-hidden className={cn('h-1', good ? 'bg-success-dot' : 'bg-danger-line')} />
      <p className="m-0 flex flex-col gap-1 pt-3 text-caption text-ink-3">
        <span className={cn('font-semibold', good ? 'text-success-text' : 'text-danger-text')}>{good ? 'Do' : "Don't"}</span>
        {why}
      </p>
    </div>
  )
}

// 단계 흐름. 번호와 짧은 제목, 그 아래 화면에서 보이는 것
export function Steps({ items, className }: { items: { title: string; text: ReactNode; visual?: ReactNode }[]; className?: string }) {
  return (
    <ol className={cn('m-0 grid list-none gap-4 p-0 md:grid-flow-col md:auto-cols-fr', className)}>
      {items.map((it, i) => (
        <li key={it.title} className="flex flex-col gap-3 border-t-2 border-ink pt-4">
          <span className="text-label-sm text-ink-3 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-title-2">{it.title}</span>
          {it.visual && (
            <div inert className="flex min-h-12 items-center">
              {it.visual}
            </div>
          )}
          <span className="text-body text-ink-2">{it.text}</span>
        </li>
      ))}
    </ol>
  )
}

// 예시 칸 하나에 라벨을 붙인다. 알림 선택처럼 여러 예시를 나란히 둘 때
// 예시는 inert라 눌리거나 스크린리더가 실제 알림으로 읽지 않는다. 직접 해 보는 버튼은 action에
export function Tile({
  title,
  meta,
  children,
  action,
  className,
}: {
  title: string
  meta?: ReactNode
  children: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-4 rounded-lg bg-canvas p-5', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-label">{title}</span>
        {meta && <span className="text-caption text-ink-3">{meta}</span>}
      </div>
      <div inert className="flex flex-1 flex-col justify-center gap-3 rounded-md bg-surface p-4 ring-1 ring-line-subtle">
        {children}
      </div>
      {action}
    </div>
  )
}

// 쓰인 화면: 이 컴포넌트가 실제 서비스 어디에 있는지 캡처로 보여 준다
export function UsedIn({ items }: { items: { src: string; alt: string; caption: string; phone?: boolean }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {items.map((it) => (
        <Screen key={it.src + it.caption} src={it.src} alt={it.alt} caption={it.caption} phone={it.phone} />
      ))}
    </div>
  )
}
