import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { usedIn } from 'virtual:used-icons'
import { BrandWash } from '@fe/components/brand/BrandWash'
import { Banner } from '@fe/components/ui/Banner'
import { Button } from '@fe/components/ui/Button'
import { buttonClass } from '@fe/components/ui/buttonClass'
import { RevisionNote } from '@fe/components/ui/RevisionNote'
import { StatusBadge } from '@fe/components/ui/StatusBadge'
import { useToast } from '@fe/components/ui/useToast'
import { FormError } from '@fe/components/form/FormError'
import { LabeledField } from '@fe/components/form/LabeledField'
import { fieldBorder, fieldControl } from '@fe/components/form/fieldClass'
import { cn } from '@fe/lib/cn'
import { Code, DocPage, Preview, RuleTable, Rules, Section, Text } from '../docs/Doc'
import { Annotated, DoDont, Screen, Steps, Tile } from '../docs/Visual'
import { useCountUp } from '../docs/motion'
import { tokens } from '../docs/tokens'
import { nav } from '../nav'
import { changes } from '../docs/changes'

/* ───────── 소개 ───────── */

const principles = [
  [
    '흑백이 일을 하고, 브랜드 색은 표식에만 쓴다',
    '텍스트, 버튼, 선은 회색 단계로만 만듭니다. 새싹 초록은 디인재 캐릭터와 첫 화면 배경에, KT 레드는 로고 안에만 둡니다.',
  ],
  ['조용한 업무 도구', '담당자는 수십 건을 이어서 검토합니다. 오래 봐도 피곤하지 않게 그림자를 줄이고, 옅은 선과 면의 차이로 나눕니다.'],
  ['할 일이 먼저 보인다', '상태 배경색은 손댈 일이 있는 상태에만 깔고, 목록은 담당자가 손댈 순서로 보여 줍니다.'],
  ['모양으로도 구분한다', '색만으로 뜻을 전하지 않습니다. 상태 배지는 점과 텍스트, 비고는 아이콘과 텍스트입니다.'],
  ['Primary 버튼은 화면에 하나', '검정 버튼은 그 화면의 결정 하나에만 씁니다.'],
  ['할 일을 먼저 쓴다', '화면 문구는 사용자가 할 일을 먼저 말하고, 오류는 이유와 고치는 법을 함께 씁니다.'],
]

const iconCount = Object.keys(usedIn).length
const styleCount = tokens.type.groups.reduce((n, g) => n + g.styles.length, 0)
const componentCount = nav.find((g) => g.label === '컴포넌트')!.items.length

function Stat({ value, label }: { value: number; label: string }) {
  const n = useCountUp(value)
  return (
    <div className="flex flex-col gap-1">
      <span className="text-number tabular-nums">{n}</span>
      <span className="text-caption text-ink-3">{label}</span>
    </div>
  )
}

// 첫 화면 구성 카드에 붙이는 작은 그림. 실제 토큰과 컴포넌트로 그린다
const groupVisual: Record<string, ReactNode> = {
  '기본 요소': (
    <>
      {['bg-ink', 'bg-gray-500', 'bg-gray-300', 'bg-sprout', 'bg-kt-red'].map((c) => (
        <span key={c} className={cn('size-8 rounded-full ring-1 ring-line-subtle', c)} />
      ))}
      <span className="ml-2 text-title-1">Aa</span>
    </>
  ),
  컴포넌트: (
    <>
      <span className={buttonClass({ variant: 'primary', size: 'compact' })}>제출하기</span>
      <StatusBadge status="REVISION_REQUIRED" />
      <StatusBadge status="CONFIRMED" />
    </>
  ),
  패턴: <span className="rounded-md bg-ink px-4 py-2 text-caption text-surface">보완 요청을 보냈어요</span>,
  글쓰기: (
    <span className="flex flex-col gap-1 text-caption">
      <span className="text-success-text">이렇게: 보완 요청 보내기</span>
      <span className="text-danger-text">이렇게 쓰지 않음: 확인</span>
    </span>
  ),
}

export function HomePage() {
  return (
    <article className="flex flex-col gap-20 md:gap-24">
      {/* 첫 화면: 서비스 로그인 화면과 같은 민트 배경과 회로선 */}
      <header className="hero relative isolate -mx-5 overflow-hidden md:-mx-0 md:rounded-xl">
        <BrandWash full />
        <div className="relative flex min-h-[26rem] flex-col justify-end gap-6 px-6 pt-24 pb-10 md:min-h-[32rem] md:px-12 md:pb-12">
          <p className="hero-line flex items-center gap-2 text-caption font-semibold text-ink-2" style={{ animationDelay: '0.2s' }}>
            KT그룹희망나눔재단
          </p>
          <h1 className="m-0 text-display-sm md:text-display">
            <span className="hero-line block" style={{ animationDelay: '0.35s' }}>
              KT디지털인재장학생
            </span>
            <span className="hero-line block text-ink-3" style={{ animationDelay: '0.5s' }}>
              스타일가이드
            </span>
          </h1>
          <p className="hero-line max-w-xl text-title-2 font-normal text-balance text-ink-2" style={{ animationDelay: '0.65s' }}>
            장학생은 서류를 내고, 담당자는 검토합니다. 두 사람이 쓰는 화면의 색, 타이포그래피, 컴포넌트를 한곳에 모았습니다.
          </p>
          <div className="hero-line flex flex-wrap gap-3 pt-2" style={{ animationDelay: '0.8s' }}>
            <Link to="/foundations/color" className={buttonClass({ variant: 'primary' })}>
              기본 요소 보기
            </Link>
            <Link to="/components/button" className={buttonClass({ className: 'bg-surface/70 backdrop-blur-sm' })}>
              컴포넌트 보기
            </Link>
          </div>
        </div>
      </header>

      <section data-reveal className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line-subtle py-10 md:grid-cols-4">
        <Stat value={tokens.color.tokens.length} label="색 토큰" />
        <Stat value={styleCount} label="텍스트 스타일" />
        <Stat value={componentCount} label="컴포넌트 문서" />
        <Stat value={iconCount} label="서비스에서 쓰는 아이콘" />
      </section>

      <Section title="실제 화면">
        <Text>스타일가이드의 색, 타이포그래피, 컴포넌트가 서비스에서 이렇게 쓰입니다. 화면은 목업 데이터로 찍었습니다. 누르면 크게 열립니다.</Text>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="m-0 text-label text-ink-3">장학생, 주로 휴대폰</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-[repeat(2,minmax(0,12rem))_minmax(0,1fr)] md:items-start">
              <Screen src="m_tasks.webp" alt="장학생 내 할 일 화면(휴대폰)" caption="내 할 일" phone />
              <Screen src="m_submit.webp" alt="장학생 제출 화면(휴대폰)" caption="제출" phone />
              <Screen src="tasks.webp" alt="장학생 내 할 일 화면(PC)" caption="내 할 일(PC)" className="col-span-2 md:col-span-1" />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="m-0 text-label text-ink-3">재단 담당자, 주로 PC</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Screen src="mhome.webp" alt="담당자 홈 화면" caption="홈. 검토를 기다리는 서류와 처리할 요청" />
              <Screen src="msubs.webp" alt="제출 현황 목록 화면" caption="제출 현황 목록" />
              <Screen src="review.webp" alt="서류 검토 화면" caption="서류 검토. 입력값과 서류에서 읽은 값을 나란히" />
              <Screen src="scholars.webp" alt="장학생 목록 화면" caption="장학생 목록" />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="m-0 text-label text-ink-3">공통</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Screen src="login.webp" alt="로그인 화면" caption="로그인" />
            </div>
          </div>
        </div>
      </Section>

      <Section title="디자인 원칙">
        <ol className="m-0 grid list-none gap-x-10 gap-y-10 p-0 md:grid-cols-2 xl:grid-cols-3">
          {principles.map(([t, d], i) => (
            <li key={t} className="flex flex-col gap-3 border-t border-ink pt-5">
              <span className="text-label-sm text-ink-3 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-title-2">{t}</span>
              <span className="text-body-long text-ink-2">{d}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="누가 쓰나">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['장학생', '주로 휴대폰', '마감 전에 성적을 입력하고 성적증명서를 올려 제출합니다. 보완 요청을 받으면 고쳐서 다시 냅니다.'],
            ['재단 담당자', '주로 PC', '요청을 만들어 공개하고, 제출 현황을 보며 하나씩 검토합니다. 장학생 명단을 관리하고 엑셀로 내려받습니다.'],
          ].map(([who, device, what]) => (
            <div key={who} className="flex flex-col gap-3 rounded-lg bg-canvas p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-title-2">{who}</span>
                <span className="text-caption text-ink-3">{device}</span>
              </div>
              <p className="text-body-long text-ink-2">{what}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="구성">
        <div className="grid gap-4 md:grid-cols-2">
          {nav.slice(1).map((g) => (
            <Link
              key={g.label}
              to={g.items[0].path}
              className="group flex flex-col gap-3 rounded-lg p-6 text-ink no-underline ring-1 ring-line-subtle transition-shadow hover:ring-line"
            >
              <span aria-hidden className="mb-2 flex h-20 items-center gap-3 overflow-hidden rounded-md bg-canvas px-5">
                {groupVisual[g.label]}
              </span>
              <span className="flex items-center justify-between text-label">
                {g.label}
                <ArrowRight size={16} strokeWidth={2} aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
              </span>
              <span className="text-body text-ink-3">{g.items.map((it) => it.label).join(', ')}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="문서 읽는 법">
        <Text>컴포넌트 페이지는 아래 순서로 씁니다. 필요 없는 구역은 뺍니다.</Text>
        <ol className="m-0 grid list-none gap-x-8 gap-y-5 p-0 md:grid-cols-2">
          {[
            ['사용 시점', '사용할 때와 사용하지 않을 때. 대신 쓸 컴포넌트 링크'],
            ['구성 요소', '번호를 붙인 실제 컴포넌트와 각 요소 이름'],
            ['종류, 크기, 상태', 'Variant, Size, State와 쓰는 곳'],
            ['사용 가이드', "규칙과 Do / Don't 예시"],
            ['적용 화면', '서비스에 적용된 실제 화면'],
            ['접근성', '기본 지원과 추가로 지원해야 할 것'],
            ['Props', '자주 쓰는 속성 표'],
            ['관련 컴포넌트', '같이 보면 좋은 컴포넌트와 패턴'],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4 border-t border-line-subtle pt-4">
              <span className="text-label-sm text-ink-3 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex flex-col gap-1">
                <span className="text-label">{t}</span>
                <span className="text-body text-ink-2">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="코드와 함께 바뀝니다">
        <Rules
          items={[
            <>
              색, 타이포그래피, 간격 같은 값은 프론트 레포의 <Code>design/tokens.json</Code>에서 읽습니다.
            </>,
            <>
              버튼, 배지, 표 같은 컴포넌트는 프론트 레포의 <Code>src/components</Code>를 그대로 불러와 그립니다.
            </>,
            '이 사이트는 매일 새벽 프론트 main을 받아 다시 만듭니다. 서비스에서 컴포넌트를 고치면 다음 날 여기도 바뀝니다.',
            '설명 글은 이 사이트 레포에 있어서, 규칙이 바뀌면 글은 따로 고칩니다.',
          ]}
        />
      </Section>
    </article>
  )
}

/* ───────── 패턴 ───────── */

const P = '패턴'

// 정지 화면용 토스트와 다이얼로그. 실제 컴포넌트는 화면 위에 떠서, 예시 칸 안에는 같은 모양만 그린다
function ToastLook({ children }: { children: ReactNode }) {
  return <p className="m-0 w-fit rounded-md bg-ink px-5 py-3 text-body text-surface shadow-2">{children}</p>
}

function DialogLook({ title, body, action }: { title: string; body: string; action: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg bg-surface p-5 shadow-3 ring-1 ring-line-subtle">
      <p className="m-0 text-title-2">{title}</p>
      <p className="m-0 text-body text-ink-2">{body}</p>
      <div className="mt-1 flex justify-end gap-2">
        <Button size="compact">취소</Button>
        <Button size="compact" variant="primary">
          {action}
        </Button>
      </div>
    </div>
  )
}

function FieldLook({ error }: { error?: string }) {
  return (
    <LabeledField label="학기 평점" required error={error}>
      {(p) => <input {...p} readOnly value="4.7" className={cn(fieldControl, 'max-w-40 tabular-nums', fieldBorder(!!error))} />}
    </LabeledField>
  )
}

export function FeedbackPatternPage() {
  const toast = useToast()
  return (
    <DocPage group={P} title="알림 선택" lead="알릴 내용의 범위와 사용자가 해야 할 일에 따라 알림 방법을 정합니다.">
      <Section title="한눈에 보기">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Tile title="칸 아래 문구" meta="입력 필드 하나">
            <FieldLook error="만점 기준(4.5)보다 커요." />
          </Tile>
          <Tile title="줄 안 문구" meta="버튼 하나">
            <div className="flex items-center gap-3">
              <Button>임시 저장</Button>
              <span className="text-caption text-ink-3 tabular-nums">11:42 저장됨</span>
            </div>
          </Tile>
          <Tile title="폼 오류" meta="작은 폼의 서버 실패">
            <Button variant="primary" className="w-full">
              로그인
            </Button>
            <FormError>이메일이나 비밀번호가 맞지 않아요.</FormError>
          </Tile>
          <Tile title="배너" meta="화면 전체, 해결될 때까지">
            <Banner tone="danger" title="저장하지 못했어요">
              입력한 내용은 그대로 있어요.
            </Banner>
          </Tile>
          <Tile title="보완 요청 메모" meta="다시 제출할 때까지">
            <RevisionNote reason="평점이 보이지 않습니다. 원본 PDF로 다시 올려 주세요." />
          </Tile>
          <Tile
            title="토스트"
            meta="4초 뒤 사라짐"
            action={
              <Button size="compact" className="w-fit" onClick={() => toast('보완 요청을 보냈어요')}>
                실제로 띄워 보기
              </Button>
            }
          >
            <ToastLook>보완 요청을 보냈어요</ToastLook>
          </Tile>
          <Tile title="확인 다이얼로그" meta="되돌릴 수 없는 액션 전" className="md:col-span-2 xl:col-span-1">
            <DialogLook title="요청 공개하기" body="공개한 뒤에는 입력 항목을 바꿀 수 없어요." action="공개하기" />
          </Tile>
        </div>
      </Section>

      <Section title="무엇을 고를까">
        <ol className="m-0 flex list-none flex-col p-0">
          {[
            ['되돌릴 수 없는 액션을 하려고 하나요?', '확인 다이얼로그'],
            ['입력 필드 하나의 문제인가요?', '칸 아래 문구'],
            ['로그인이나 다이얼로그처럼 작은 폼의 실패인가요?', '폼 오류'],
            ['담당자가 남긴 사유인가요?', '보완 요청 메모'],
            ['화면 전체와 관련 있고, 읽고 나서 할 일이 있나요?', '배너'],
            ['성공했는데 화면에 결과가 따로 보이지 않나요?', '토스트'],
          ].map(([q, a]) => (
            <li key={q} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-line-subtle py-4">
              <span className="text-body text-ink-2">{q}</span>
              <span className="flex items-center gap-2 text-label">
                <ArrowRight size={16} strokeWidth={2} aria-hidden className="text-ink-3" />
                {a}
              </span>
            </li>
          ))}
        </ol>
        <Text>위에서부터 차례로 물어보고 처음 "예"가 나온 방법을 씁니다.</Text>
      </Section>

      <Section title="규칙">
        <Rules
          items={[
            '성공은 토스트, 실패는 배너입니다.',
            '되돌릴 수 없는 액션만 다이얼로그로 한 번 더 묻습니다. 버튼 라벨은 "확인" 대신 액션 이름입니다.',
            '화면의 버튼이나 결과가 이미 말하는 내용은 안내 문장으로 다시 쓰지 않습니다.',
          ]}
        />
      </Section>
    </DocPage>
  )
}

export function SubmitPatternPage() {
  return (
    <DocPage group={P} title="저장과 제출" lead="장학생이 성적을 입력하고 제출하는 흐름입니다.">
      <Section title="흐름">
        <Steps
          items={[
            {
              title: '임시 저장',
              visual: (
                <span className="flex items-center gap-2">
                  <Button size="compact">임시 저장</Button>
                  <span className="text-caption text-ink-3 tabular-nums">11:42 저장됨</span>
                </span>
              ),
              text: '버튼 옆에 저장한 시각이 남습니다. 토스트는 띄우지 않습니다.',
            },
            {
              title: '제출',
              visual: (
                <Button size="compact" variant="primary" disabled>
                  제출하는 중
                </Button>
              ),
              text: '확인 다이얼로그를 거친 뒤, 버튼이 "제출하는 중"으로 바뀌고 눌리지 않습니다.',
            },
            {
              title: '검토 대기',
              visual: <StatusBadge status="SUBMITTED" />,
              text: '제출이 끝나면 상태가 바뀌고 제출 완료 알림이 나옵니다.',
            },
          ]}
        />
      </Section>

      <Section title="일이 생겼을 때">
        <div className="grid gap-4 md:grid-cols-2">
          <Tile title="제출에 실패했을 때" meta="입력값은 그대로">
            <Banner tone="danger" title="제출하지 못했어요" action={<Button size="compact">다시 시도</Button>}>
              서버에 연결하지 못했어요. 입력한 내용은 그대로 있어요.
            </Banner>
          </Tile>
          <Tile title="보완 요청을 받았을 때" meta="고칠 칸만 입력">
            <div className="flex items-center gap-2">
              <StatusBadge status="REVISION_REQUIRED" />
            </div>
            <RevisionNote reason="평점이 성적증명서와 다릅니다. 확인해 주세요." hint="고칠 항목만 다시 입력하면 돼요." />
          </Tile>
        </div>
        <Text>
          보완 요청을 받으면 고칠 칸 라벨 옆에 "고칠 항목"이 붙고, 나머지 칸은 자물쇠와 함께 읽기 전용이 됩니다. 고친 칸이 있을 때만 다시 제출할 수 있습니다.
        </Text>
      </Section>

      <Section title="실제 화면">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_14rem] md:items-start">
          <Screen src="submit.webp" alt="장학생 제출 화면. 보완 요청 메모 아래에 고칠 항목과 읽기 전용 칸이 있다" caption="보완 요청을 받은 제출 화면(PC)" />
          <Screen src="m_submit.webp" alt="휴대폰 장학생 제출 화면" caption="휴대폰" phone />
        </div>
      </Section>

      <Section title="파일 올리기">
        <Rules
          items={[
            '파일 첨부 버튼은 점선 테두리의 Secondary 버튼(32px)이고, 아래에 허용 형식과 용량을 한 줄로 씁니다.',
            '끌어 놓는 동안에만 항목 둘레에 점선을 보여 줍니다.',
            '올리는 중에는 진행률, 끝나면 체크 표시가 나타납니다. 실패하면 이유와 [다시 시도].',
            '올리다 실패한 파일은 서버에서도 지워서, 바로 다시 올릴 수 있게 합니다.',
          ]}
        />
      </Section>

      <Section title="화면을 떠날 때와 버튼 자리">
        <div className="grid gap-4 md:grid-cols-2">
          <Tile title="저장하지 않고 떠날 때">
            <DialogLook title="저장하지 않고 나가기" body="입력한 내용이 사라져요." action="저장하지 않고 나가기" />
          </Tile>
          <Tile title="버튼 자리" meta="폼 끝, 고정하지 않음">
            <div className="flex justify-end gap-2">
              <Button>임시 저장</Button>
              <Button variant="primary">제출하기</Button>
            </div>
            <p className="m-0 text-caption text-ink-3">PC는 오른쪽, 휴대폰은 두 버튼이 반씩 전체 폭</p>
          </Tile>
        </div>
      </Section>
    </DocPage>
  )
}

export function ListPatternPage() {
  return (
    <DocPage group={P} title="목록" lead="담당자 목록 화면 세 곳(요청 관리, 제출 현황, 장학생)은 같은 구조입니다.">
      <Section title="위에서 아래로">
        <Annotated
          src="list.webp"
          alt="제출 현황 목록 화면"
          marks={[
            { top: 11.3, title: '제목 줄', text: '제목과 인원 수, 오른쪽에 페이지 액션 버튼' },
            { top: 24.6, title: '필터 줄', text: '상태 칩, 찾기, 오른쪽 끝에 내보내기. 모두 32px' },
            { top: 36, title: '표', text: '필터 줄과 16px 띄움. 열은 누구, 상태, 소속, 숫자, 비고 순서' },
            { top: 92.3, title: '아래 줄', text: '가운데 페이지 번호, 오른쪽 페이지당 개수' },
          ]}
        />
      </Section>
      <Section title="규칙">
        <Rules
          items={[
            '선택한 필터, 정렬, 쪽, 페이지당 개수는 주소에 남겨 새로고침과 링크 공유에도 유지합니다.',
            '새 결과가 오면 행 목록만 다시 나타납니다. 제목과 필터 줄은 움직이지 않습니다.',
            '서버가 아직 못 하는 기능의 버튼은 보이지 않게 합니다. 예: 마감 연장은 진행 중인 요청에서만.',
            '만들기 버튼은 목록을 불러오는 중이거나 실패해도 보입니다.',
          ]}
        />
      </Section>
    </DocPage>
  )
}

export function ImportPatternPage() {
  return (
    <DocPage group={P} title="엑셀 일괄 등록" lead="새 기수 장학생을 엑셀 한 파일로 한 번에 등록합니다.">
      <Section title="흐름">
        <Steps
          className="md:grid-flow-row md:grid-cols-2 xl:grid-flow-col xl:grid-cols-none"
          items={[
            { title: '기수 선택', text: '없으면 새 기수를 만듭니다. 선발 연도 4자리만 입력하면 "2027년 선발"이 됩니다.' },
            { title: '파일 올리기', text: '양식을 받아 채운 뒤 끌어다 놓거나 눌러서 선택합니다. 휴대폰은 파일 선택만 됩니다.' },
            { title: '바로 검사', text: '서버로 보내기 전에 화면에서 읽어 고칠 것을 모두 보여 줍니다.' },
            { title: '등록', text: '고칠 것이 없으면 "N명을 등록해요" 표와 [N명 등록하기].' },
            { title: '안내 메일', text: '결과 화면에서 로그인 안내 메일을 보냅니다.' },
          ]}
        />
      </Section>
      <Section title="고칠 것 보여 주기">
        <Preview surface>
          <div className="flex flex-col gap-4">
            <p className="m-0 text-title-2">2줄을 고쳐야 해요</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-body">
                <thead>
                  <tr className="text-label-sm text-ink-3">
                    {['줄', '이름', '이메일', '연락처', '고칠 점'].map((h) => (
                      <th key={h} scope="col" className="border-b border-line px-3 py-2 font-semibold first:pl-0">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-ink-2">
                  <tr>
                    <td className="border-b border-line-subtle px-3 py-3 pl-0 tabular-nums">4</td>
                    <td className="border-b border-line-subtle px-3 py-3">김예시</td>
                    <td className="border-b border-line-subtle px-3 py-3 text-danger-text">빈칸</td>
                    <td className="border-b border-line-subtle px-3 py-3 tabular-nums">010-1234-5678</td>
                    <td className="border-b border-line-subtle px-3 py-3">이메일을 입력해 주세요</td>
                  </tr>
                  <tr>
                    <td className="border-b border-line-subtle px-3 py-3 pl-0 tabular-nums">9</td>
                    <td className="border-b border-line-subtle px-3 py-3">이예시</td>
                    <td className="border-b border-line-subtle px-3 py-3">lee@example.com</td>
                    <td className="border-b border-line-subtle px-3 py-3 text-danger-text tabular-nums">1234</td>
                    <td className="border-b border-line-subtle px-3 py-3">0으로 시작하는 9~11자리 숫자로 입력해 주세요</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Preview>
        <Rules
          items={[
            '고칠 줄만 모든 열과 함께 보여 줍니다. 첫 열은 엑셀 줄 번호입니다.',
            '문제 칸은 빨간 텍스트(빈 칸은 "빈칸"), 이유는 마지막 "고칠 점" 열입니다. 칸 배경색과 툴팁은 쓰지 않습니다.',
            '이미 등록된 이메일처럼 서버가 알려 주는 문제도 같은 표에 넣습니다.',
            '표는 1280px 이상에서만, 좁으면 줄마다 카드로 보여 줍니다.',
          ]}
        />
      </Section>
    </DocPage>
  )
}

export function PasswordPatternPage() {
  return (
    <DocPage
      group={P}
      title="임시 비밀번호 전달"
      lead="장학생을 등록하면 임시 비밀번호가 만들어집니다. 로그인 안내 메일로 보내는 것이 기본이고, 파일과 화면 표시는 메일을 쓸 수 없을 때의 보조입니다."
    >
      <Section title="등록 결과 화면">
        <Preview surface>
          <div className="flex max-w-xl flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="m-0 text-title-1">3명을 등록했어요</p>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-canvas px-4 py-3">
                <span className="text-body text-ink-2">로그인 안내 메일을 보내세요</span>
                <Button size="compact" variant="primary">
                  메일 보내기
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-2 border-t border-line-subtle pt-5">
              <span className="text-label-sm text-ink-3">메일을 쓸 수 없을 때</span>
              <div className="flex items-center justify-between gap-3">
                <span className="text-body text-ink-2">임시 비밀번호 안내 파일</span>
                <Button size="compact">파일 받기</Button>
              </div>
            </div>
          </div>
        </Preview>
        <Rules
          items={[
            '제목은 결과, 바로 아래 [메일 보내기] 줄이 할 일입니다.',
            '메일을 보내면 비밀번호가 새로 만들어지므로 파일과 화면의 비밀번호는 숨깁니다.',
            '파일은 이 화면에서 한 번만 받을 수 있어서, 받기 전에 화면을 떠나면 한 번 묻습니다.',
            '엑셀의 모든 칸을 텍스트 형식으로 넣어 =, -로 시작하는 값이 수식으로 바뀌거나 앞자리 0이 사라지지 않게 합니다.',
          ]}
        />
      </Section>
      <Section title="다시 보내기">
        <Rules
          items={[
            '장학생 상세의 [임시 비밀번호 다시 보내기]로 새 임시 비밀번호를 메일로 보냅니다.',
            '계정이 잠겼거나 사용 중지면 버튼을 숨기고 이유를 보여 줍니다.',
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 글쓰기 ───────── */

const W = '글쓰기'

export function WritingPage() {
  return (
    <DocPage group={W} title="화면 문구" lead="사용자가 할 일을 먼저, 짧고 쉬운 말로 씁니다.">
      <Section title="규칙">
        <div className="flex flex-col gap-10">
          <DoDont rule="말끝은 해요체" noWhy="명령하는 말처럼 들립니다." yes={<span>평점을 입력해 주세요</span>} no={<span>평점을 입력하세요</span>} />
          <DoDont
            rule="할 일을 먼저"
            noWhy="무엇을 해야 하는지 바로 보이지 않습니다."
            yes={<span>직전 학기 평점을 입력해 주세요</span>}
            no={<span>평점 입력이 필요합니다</span>}
          />
          <DoDont
            rule="버튼은 동사로 끝냄"
            noWhy="버튼만 보고는 누르면 무슨 일이 생기는지 알 수 없습니다."
            yes={
              <>
                <Button variant="primary">보완 요청 보내기</Button>
                <Button>확인 완료</Button>
              </>
            }
            no={
              <>
                <Button variant="primary">확인</Button>
                <Button>예</Button>
              </>
            }
          />
          <DoDont
            rule='결과는 "~했어요"'
            noWhy="딱딱하고 길게 읽힙니다."
            yes={<ToastLook>보완 요청을 보냈어요</ToastLook>}
            no={<ToastLook>보완 요청이 완료되었습니다</ToastLook>}
          />
          <DoDont
            rule="나열은 간격, 쉼표, 줄바꿈"
            yes={
              <span className="flex gap-4 text-ink-2">
                <span>2025년 선발</span>
                <span>한양대학교</span>
              </span>
            }
            no={<span className="text-ink-2">2025년 선발 · 한양대학교</span>}
            noWhy="항목이 끊겨 보여 읽기 어렵습니다."
          />
          <DoDont
            rule="방어하는 말을 빼기"
            noWhy="할 수 있는 일보다 불이익이 먼저 보입니다."
            yes={<span>마감 뒤에도 낼 수 있어요</span>}
            no={<span>단, 마감 이후 제출 시 불이익이 있을 수 있음</span>}
          />
          <DoDont
            rule="같은 것은 같은 이름으로"
            noWhy="같은 화면인지 헷갈립니다."
            yes={<span>메뉴 "요청 관리" = 화면 제목 "요청 관리"</span>}
            no={<span>메뉴 "요청 관리", 제목 "제출 요청 목록"</span>}
          />
        </div>
      </Section>
      <Section title="자주 쓰는 이름">
        <RuleTable
          head={['이름', '뜻']}
          rows={[
            ['요청', '담당자가 장학생에게 보내는 제출 요청(예: 2026학년도 1학기 성적증명서 제출)'],
            [
              '제출 상태',
              <span key="s" className="flex flex-wrap gap-2">
                {(['NOT_SUBMITTED', 'DRAFT', 'SUBMITTED', 'REVISION_REQUIRED', 'CONFIRMED'] as const).map((st) => (
                  <StatusBadge key={st} status={st} />
                ))}
              </span>,
            ],
            ['장학생 상태', '재학, 휴학, 수료, 중단'],
            ['보완 요청', '담당자가 고칠 것을 알려 다시 내게 하는 것'],
            ['마감 후', '마감이 지난 뒤 낸 제출(허용된 일)'],
            ['서류와 다름', '입력값과 성적증명서에서 읽은 값이 다름'],
          ]}
        />
      </Section>
    </DocPage>
  )
}

export function ErrorWritingPage() {
  return (
    <DocPage group={W} title="오류 문구" lead="무엇이 안 됐는지, 왜 그런지, 다음에 할 일을 씁니다. 서버의 오류 코드는 한곳에서 화면 문구로 바꿉니다.">
      <Section title="규칙">
        <div className="flex flex-col gap-10">
          <DoDont
            rule="무엇이 안 됐는지와 이유"
            noWhy="무엇이 왜 안 됐는지 알 수 없습니다."
            yes={
              <Banner tone="danger" title="메일을 보내지 못했어요">
                메일 서버가 아직 설정되지 않아 보낼 수 없어요.
              </Banner>
            }
            no={<Banner tone="danger" title="오류가 발생했습니다." />}
          />
          <DoDont
            rule="다음에 할 일"
            noWhy="언제, 무엇을 다시 해야 하는지 알 수 없습니다."
            yes={<span>새로고침해서 지금 상태를 확인해 주세요.</span>}
            no={<span>잠시 뒤 다시 시도하세요.</span>}
          />
          <DoDont
            rule="서버 메시지를 그대로 보여 주지 않음"
            noWhy="서버가 보낸 개발용 문장이라 사용자가 이해하기 어렵습니다."
            yes={<span>형식이 맞지 않는 항목이 있어요. 입력한 내용을 확인해 주세요.</span>}
            no={<span>요청 값이 올바르지 않습니다.</span>}
          />
          <DoDont
            rule="사용자 탓을 하지 않음"
            noWhy="사용자를 탓하는 말로 들립니다."
            yes={<FormError>이메일이나 비밀번호가 맞지 않아요.</FormError>}
            no={<FormError>잘못 입력했어요.</FormError>}
          />
          <DoDont
            rule="입력이 남아 있으면 알림"
            noWhy="입력한 내용이 사라졌는지 걱정하게 됩니다."
            yes={<span>서버에 연결하지 못했어요. 입력한 내용은 그대로 있어요.</span>}
            no={<span>연결 실패</span>}
          />
          <DoDont
            rule="물어볼 곳"
            noWhy="이 서비스에는 고객센터가 없습니다."
            yes={<span>담당자 화면은 개발팀, 장학생 화면은 담당자</span>}
            no={<span>고객센터에 문의하세요</span>}
          />
        </div>
      </Section>
      <Section title="어디에 두나">
        <div className="grid gap-4 md:grid-cols-3">
          <Tile title="입력 필드 하나" meta="그 칸 아래">
            <FieldLook error="만점 기준(4.5)보다 커요." />
          </Tile>
          <Tile title="작은 폼의 서버 실패" meta="버튼 가까이 한 줄">
            <Button variant="primary" className="w-full">
              로그인
            </Button>
            <FormError>서버에 연결하지 못했어요.</FormError>
          </Tile>
          <Tile title="화면 전체" meta="배너">
            <Banner tone="danger" title="저장하지 못했어요">
              입력한 내용은 그대로 있어요.
            </Banner>
          </Tile>
        </div>
        <Text>입력 필드 문제면 그 칸으로 포커스를 옮깁니다. 배너 제목은 실패한 액션, 본문은 이유와 할 일입니다.</Text>
      </Section>
      <Section title="코드">
        <Text>
          <p>
            서버 오류 코드를 문구로 바꾸는 곳은 <Code>src/api/errorText.ts</Code> 하나입니다. 새 오류 코드가 생기면 여기에 문구를 더합니다.
          </p>
        </Text>
      </Section>
    </DocPage>
  )
}

/* ───────── 업데이트 기록 ───────── */

export function ChangesPage() {
  return (
    <DocPage
      group="시작하기"
      title="업데이트 기록"
      lead="이 스타일가이드에서 바뀐 것을 최근 순으로 적습니다. 컴포넌트 자체의 변경은 프론트 레포의 커밋 기록을 봅니다."
    >
      <ol className="m-0 flex list-none flex-col p-0">
        {changes.map((c) => (
          <li key={c.date + c.title} data-reveal className="grid gap-3 border-t border-line-subtle py-8 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] md:gap-8">
            <span className="flex flex-col gap-1">
              <time dateTime={c.date} className="text-label tabular-nums">
                {c.date}
              </time>
              {c.pr && (
                <a
                  href={`https://github.com/MinhaKim02/kt-dtalent-styleguide/pull/${c.pr}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-caption text-ink-3 underline-offset-4 hover:text-ink"
                >
                  PR #{c.pr}
                  <span className="sr-only">(새 탭)</span>
                </a>
              )}
            </span>
            <span className="flex flex-col gap-3">
              <h2 className="m-0 text-title-2">{c.title}</h2>
              <Rules items={c.items} />
            </span>
          </li>
        ))}
      </ol>
    </DocPage>
  )
}
