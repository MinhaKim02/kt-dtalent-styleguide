import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '@fe/lib/cn'

// 문서 페이지의 공통 조각. 모든 페이지가 같은 순서와 모양으로 읽히게 한다

export function DocPage({ group, title, lead, source, children }: { group: string; title: string; lead: ReactNode; source?: string[]; children: ReactNode }) {
  return (
    <article className="flex flex-col gap-16 md:gap-20">
      <header className="prose flex flex-col gap-4">
        <p className="text-label-sm text-ink-3">{group}</p>
        <h1 className="m-0 text-display-sm md:text-display">{title}</h1>
        <p className="text-title-2 font-normal text-balance text-ink-2">{lead}</p>
        {source && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-caption text-ink-3">
            <span>코드</span>
            {source.map((s) => (
              <a key={s} href={`https://github.com/kt-dtalent-platform/frontend/blob/main/src/${s}`} target="_blank" rel="noreferrer" className="doc-mono text-ink-2 underline-offset-4 hover:text-ink">
                {s.split('/').pop()}
              </a>
            ))}
          </p>
        )}
      </header>
      {children}
    </article>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section id={title.replace(/[\s,]+/g, '-')} data-reveal className="flex scroll-mt-24 flex-col gap-5">
      <h2 className="m-0 text-title-1">{title}</h2>
      {children}
    </section>
  )
}

export function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="m-0 text-title-2">{title}</h3>
      {children}
    </div>
  )
}

// 읽는 글. 문단 사이 12px
export function Text({ children }: { children: ReactNode }) {
  return <div className="prose flex flex-col gap-3 text-body-long text-ink-2">{children}</div>
}

// 실제 컴포넌트를 그리는 자리. 서비스 화면처럼 회색 배경 위에 놓는다
export function Preview({ children, caption, className, surface }: { children: ReactNode; caption?: ReactNode; className?: string; surface?: boolean }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <div className={cn('rounded-lg p-8 max-md:p-5', surface ? 'border border-line-subtle bg-surface' : 'bg-canvas', className)}>{children}</div>
      {caption && <figcaption className="text-caption text-ink-3">{caption}</figcaption>}
    </figure>
  )
}

// 미리보기 안에서 라벨을 붙여 나란히 보여 줄 때
export function Specimen({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-start gap-3', className)}>
      {children}
      <span className="text-caption text-ink-3">{label}</span>
    </div>
  )
}

// 규칙 표. 첫 행은 열 이름
// wide: 열이 많아 좁은 화면에서 칸이 너무 좁아지는 표. 화면보다 좁으면 표 안에서 옆으로 밀어 본다
export function RuleTable({ head, rows, className, wide }: { head: ReactNode[]; rows: ReactNode[][]; className?: string; wide?: boolean }) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className={cn('w-full border-collapse text-left text-body', wide && 'min-w-xl')}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="border-b border-line px-3 py-2.5 align-bottom text-label-sm font-semibold whitespace-nowrap text-ink-3 first:pl-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-b border-line-subtle px-3 py-3 align-top text-ink-2 first:pl-0 first:text-ink">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// 사용 / 사용하지 않음
export function UseWhen({ yes, no }: { yes: ReactNode[]; no: ReactNode[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <List title="사용" items={yes} />
      <List title="사용하지 않음" items={no} muted />
    </div>
  )
}

function List({ title, items, muted }: { title: string; items: ReactNode[]; muted?: boolean }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg bg-canvas p-6">
      <p className={cn('text-label', muted ? 'text-ink-3' : 'text-ink')}>{title}</p>
      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-body text-ink-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className={cn('mt-2 size-1.5 shrink-0 rounded-full', muted ? 'bg-ink-disabled' : 'bg-ink')} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// 짧은 규칙 목록
export function Rules({ items }: { items: ReactNode[] }) {
  return (
    <ul className="prose m-0 flex list-none flex-col gap-2.5 p-0 text-body-long text-ink-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-ink-3" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="doc-code">{children}</code>
}

/* ───────── 컴포넌트 페이지 공통 구역 ─────────
   순서: 언제 쓰나 → 구성 → 종류, 크기, 상태 → 쓰는 법 → 접근성 → 코드 → 관련 */

// 구성 그림 안에서 부분에 번호를 붙인다. 번호는 부분 바깥(side 쪽)에 놓아 글자를 가리지 않는다
const markSide = {
  top: '-top-7 left-1/2 -translate-x-1/2',
  bottom: '-bottom-7 left-1/2 -translate-x-1/2',
  left: 'top-1/2 -left-8 -translate-y-1/2',
  right: 'top-1/2 -right-8 -translate-y-1/2',
}
export function Mark({ n, children, className, side = 'top' }: { n: number; children: ReactNode; className?: string; side?: keyof typeof markSide }) {
  return (
    <span className={cn('relative inline-flex', className)}>
      {children}
      <span aria-hidden className={cn('absolute z-10 flex size-5 items-center justify-center rounded-full bg-ink text-caption font-semibold text-on-action tabular-nums', markSide[side])}>
        {n}
      </span>
    </span>
  )
}

// 구성: 번호를 붙인 실제 컴포넌트와 부분 설명
export function Anatomy({ children, parts, surface }: { children: ReactNode; parts: [string, ReactNode][]; surface?: boolean }) {
  return (
    <div className="flex flex-col gap-6">
      <div inert className={cn('rounded-lg px-12 py-12 max-md:px-10', surface ? 'border border-line-subtle bg-surface' : 'bg-canvas')}>
        {children}
      </div>
      <ol className="m-0 grid list-none gap-x-8 gap-y-4 p-0 md:grid-cols-2">
        {parts.map(([name, text], i) => (
          <li key={name} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-caption font-semibold text-on-action tabular-nums">{i + 1}</span>
            <span className="flex flex-col gap-1">
              <span className="text-label">{name}</span>
              <span className="text-body text-ink-2">{text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

// 접근성: 기본 지원(키보드, 스크린 리더, 시각)과 화면을 만들 때 추가로 지원해야 할 것. 없는 줄은 뺀다
export function A11y({ keyboard, reader, visual, todo }: { keyboard?: ReactNode; reader?: ReactNode; visual?: ReactNode; todo?: ReactNode[] }) {
  const rows = (
    [
      ['키보드', keyboard],
      ['스크린 리더', reader],
      ['시각', visual],
    ] as const
  ).filter(([, v]) => v)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="m-0 text-label">기본 지원</p>
        <RuleTable head={['항목', '내용']} rows={rows.map(([k, v]) => [k, v])} />
      </div>
      {todo && todo.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="m-0 text-label">추가로 지원해야 할 것</p>
          <Rules items={todo} />
        </div>
      )}
    </div>
  )
}

// 코드: 자주 쓰는 속성. [이름, 값, 기본값, 설명]
export function Props({ rows }: { rows: [string, string, string, ReactNode][] }) {
  return (
    <RuleTable
      wide
      head={['속성', '타입', '기본값', '설명']}
      rows={rows.map(([name, type, def, desc]) => [<Code key="n">{name}</Code>, <span key="t" className="doc-mono text-caption">{type}</span>, def ? <span key="d" className="whitespace-nowrap"><Code>{def}</Code></span> : '–', desc])}
    />
  )
}

// 관련: 같이 보거나 대신 쓰는 컴포넌트와 패턴
export function Related({ items }: { items: { to: string; label: string; text: string }[] }) {
  return (
    <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
      {items.map((it) => (
        <li key={it.to + it.label}>
          <Link to={it.to} className="group flex h-full flex-col gap-1 rounded-lg p-5 text-ink no-underline ring-1 ring-line-subtle transition-shadow hover:ring-line">
            <span className="flex items-center justify-between text-label">
              {it.label}
              <ArrowRight size={16} strokeWidth={2} aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
            </span>
            <span className="text-body text-ink-3">{it.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
