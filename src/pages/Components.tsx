import { useState } from 'react'
import { Ban, ChevronDown, ChevronRight, Clock, Download, FileWarning, Inbox, Lock, Plus, Save, Search, Send } from 'lucide-react'
import { BrandLockup } from '@fe/components/brand/BrandLockup'
import { Dinjae } from '@fe/components/brand/Dinjae'
import { ApiError } from '@fe/api/client'
import { Banner } from '@fe/components/ui/Banner'
import { Button } from '@fe/components/ui/Button'
import { ConfirmDialog } from '@fe/components/ui/ConfirmDialog'
import { FilterChips } from '@fe/components/ui/FilterChips'
import { FormDialog } from '@fe/components/ui/FormDialog'
import { MenuButton } from '@fe/components/ui/MenuButton'
import { MetaList } from '@fe/components/ui/MetaList'
import { PageSizeSelect } from '@fe/components/ui/PageSizeSelect'
import { PageTitle } from '@fe/components/ui/PageTitle'
import { Pagination } from '@fe/components/ui/Pagination'
import { RequestStatusBadge } from '@fe/components/ui/RequestStatusBadge'
import { RevisionNote } from '@fe/components/ui/RevisionNote'
import { RowNote } from '@fe/components/ui/RowNote'
import { ScholarStatusBadge } from '@fe/components/ui/ScholarStatusBadge'
import { SortHeader } from '@fe/components/ui/SortHeader'
import { EmptyState, ErrorState, LoadingCards } from '@fe/components/ui/StateView'
import { StatusBadge } from '@fe/components/ui/StatusBadge'
import { Tag } from '@fe/components/ui/Tag'
import { useToast } from '@fe/components/ui/useToast'
import { Checkbox } from '@fe/components/form/Checkbox'
import { FormError } from '@fe/components/form/FormError'
import { LabeledField, SelectBox } from '@fe/components/form/LabeledField'
import { Radio } from '@fe/components/form/Radio'
import { fieldBorder, fieldControl, filterField } from '@fe/components/form/fieldClass'
import type { Sort } from '@fe/lib/sort'
import { cn } from '@fe/lib/cn'
import { Link } from 'react-router'
import { TriangleAlert } from 'lucide-react'
import { A11y, Anatomy, Code, DocPage, Mark, Preview, Props, Related, RuleTable, Rules, Section, Specimen, Sub, Text, UseWhen } from '../docs/Doc'
import { DoDont, UsedIn } from '../docs/Visual'

const G = '컴포넌트'

/* ───────── 버튼 ───────── */

export function ButtonPage() {
  return (
    <DocPage
      group={G}
      title="버튼"
      source={['components/ui/Button.tsx', 'components/ui/buttonClass.ts']}
      lead="버튼은 제출, 저장처럼 무언가를 할 때 누릅니다. Primary, Secondary, Ghost 세 종류에 높이는 네 가지입니다."
    >
      <Preview>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">제출하기</Button>
          <Button>
            <Save size={20} strokeWidth={1.75} aria-hidden />
            임시 저장
          </Button>
          <Button variant="ghost">
            <Download size={20} strokeWidth={1.75} aria-hidden />
            내보내기
          </Button>
        </div>
      </Preview>

      <Section title="사용 시점">
        <UseWhen
          yes={['제출, 저장, 보내기, 확인 완료처럼 무언가를 할 때', '폼과 다이얼로그의 끝', '목록 위의 보조 액션: 내보내기, 고르기 해제']}
          no={[
            <>
              다른 화면으로 옮기기만 할 때. 링크나 행 전체 링크를 씁니다(<Link to="/components/table">데이터 테이블</Link>)
            </>,
            <>
              같은 일을 하는 방법이 여러 개일 때. <Link to="/components/menu-button">메뉴 버튼</Link>으로 묶습니다
            </>,
            <>
              목록을 상태별로 나눌 때. <Link to="/components/filter-chips">필터 칩</Link>을 씁니다
            </>,
          ]}
        />
      </Section>

      <Section title="구성 요소">
        <Anatomy
          parts={[
            ['아이콘', '없어도 됨. 글자 왼쪽, 20px. "다음"처럼 옮겨 가는 버튼만 오른쪽 화살표'],
            ['라벨', '동사로 끝나는 짧은 말. 한 줄로 두고 줄바꿈하지 않음'],
            ['배경', '종류에 따라 검정, 반투명 회색, 없음. 테두리는 쓰지 않음'],
          ]}
        >
          <div className="flex items-center gap-6">
            <Button>
              <Mark n={1}>
                <Save size={20} strokeWidth={1.75} aria-hidden />
              </Mark>
              <Mark n={2}>임시 저장</Mark>
            </Button>
            <Mark n={3}>
              <Button variant="primary">제출하기</Button>
            </Mark>
          </div>
        </Anatomy>
      </Section>

      <Section title="종류">
        <Preview>
          <div className="grid gap-8 sm:grid-cols-3">
            <Specimen label="Primary: 화면에서 가장 중요한 액션 하나">
              <Button variant="primary">확인 완료</Button>
            </Specimen>
            <Specimen label="Secondary: 나머지 액션">
              <Button>보완 요청</Button>
            </Specimen>
            <Specimen label="Ghost: 덜 중요한 액션">
              <Button variant="ghost">고르기 해제</Button>
            </Specimen>
          </div>
        </Preview>
        <RuleTable
          head={['종류', '모양', '쓰는 곳']}
          rows={[
            [<Code key="p">primary</Code>, '검정 배경, 흰 텍스트', '화면에서 가장 중요한 액션 하나: 제출하기, 확인 완료, 검토 시작'],
            [<Code key="s">secondary</Code>, '반투명 회색 배경, 테두리 없음', '나머지 액션: 임시 저장, 취소, 정보 수정'],
            [<Code key="g">ghost</Code>, '배경 없음, 올리면 연한 배경', '목록의 보조 액션(내보내기), 로그아웃, 아이콘 버튼'],
          ]}
        />
      </Section>

      <Section title="크기">
        <Preview>
          <div className="flex flex-wrap items-end gap-4">
            <Specimen label="cta 48">
              <Button variant="primary" size="cta">
                로그인
              </Button>
            </Specimen>
            <Specimen label="md 44 (기본)">
              <Button variant="primary">제출하기</Button>
            </Specimen>
            <Specimen label="default 40">
              <Button size="default">취소</Button>
            </Specimen>
            <Specimen label="compact 32">
              <Button size="compact">상태 바꾸기</Button>
            </Specimen>
          </div>
        </Preview>
        <RuleTable
          head={['크기', '높이', '쓰는 곳']}
          rows={[
            [<Code key="c">cta</Code>, '48px', '화면에 하나뿐인 대표 버튼(로그인, 비밀번호 바꾸기)'],
            [<Code key="m">md</Code>, '44px', '기본. 폼 끝의 임시 저장과 제출하기'],
            [<Code key="d">default</Code>, '40px', '페이지 제목 줄의 액션, 다이얼로그 버튼'],
            [<Code key="p">compact</Code>, '32px', '표 안, 구역 머리(정보 수정), 필터 줄, 파일 첨부'],
          ]}
        />
      </Section>

      <Section title="상태">
        <Preview>
          <div className="flex flex-wrap items-end gap-6">
            <Specimen label="로딩(busy)">
              <Button variant="primary" busy>
                제출하는 중
              </Button>
            </Specimen>
            <Specimen label="비활성화(disabled)">
              <Button disabled>임시 저장</Button>
            </Specimen>
          </div>
        </Preview>
        <Rules
          items={[
            '서버에 보내는 동안은 busy입니다. 도는 표시가 붙고 글자를 "제출하는 중"처럼 바꿉니다. 색은 그대로 두고 두 번 눌리지 않게만 막습니다.',
            '비활성화는 회색 배경과 회색 텍스트입니다. 흐리게(opacity) 만들지 않습니다.',
            '누르는 동안 버튼이 97%로 살짝 작아집니다.',
          ]}
        />
      </Section>

      <Section title="사용 가이드">
        <div className="flex flex-col gap-10">
          <DoDont
            rule="Primary 버튼은 화면에 하나"
            noWhy="어느 버튼이 중요한지 알 수 없습니다."
            yes={
              <>
                <Button>임시 저장</Button>
                <Button variant="primary">제출하기</Button>
              </>
            }
            no={
              <>
                <Button variant="primary">임시 저장</Button>
                <Button variant="primary">제출하기</Button>
              </>
            }
          />
          <DoDont
            rule="라벨은 무엇을 하는지 동사로"
            noWhy="버튼만 보고는 누르면 무슨 일이 생기는지 알 수 없습니다."
            yes={
              <>
                <Button>취소</Button>
                <Button variant="primary">보완 요청 보내기</Button>
              </>
            }
            no={
              <>
                <Button>아니요</Button>
                <Button variant="primary">확인</Button>
              </>
            }
          />
        </div>
        <Rules
          items={[
            '다이얼로그와 폼 끝은 Secondary 왼쪽, Primary 오른쪽입니다.',
            'KT 레드 버튼은 쓰지 않습니다. 레드는 로고에만 씁니다.',
            '점선 테두리는 파일 첨부 자리에만 씁니다.',
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'mhome.webp', alt: '담당자 홈의 검토 시작 버튼', caption: '담당자 홈의 검토 시작' },
            { src: 'review.webp', alt: '검토 화면 위 막대의 보완 요청과 확인 완료 버튼', caption: '검토 화면' },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="Tab으로 옮기고 Enter나 Space로 누릅니다. 포커스를 받으면 검정 2px 포커스 링이 보입니다."
          reader={
            <>
              로딩(busy) 중에는 <Code>aria-busy</Code>가 붙습니다.
            </>
          }
          todo={['아이콘만 있는 버튼에는 aria-label을 붙입니다.', '서버에 보내는 동안은 disabled 대신 busy를 넘깁니다.']}
          visual="Primary 버튼의 흰 텍스트와 검정 배경은 대비 4.5:1 이상입니다. 비활성화 상태도 텍스트를 읽을 수 있는 회색을 씁니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['variant', "'primary' | 'secondary' | 'ghost'", 'secondary', '종류'],
            ['size', "'cta' | 'md' | 'default' | 'compact'", 'md', '높이'],
            ['busy', 'boolean', 'false', '서버에 보내는 동안. 누르지 못하게 막고 도는 표시를 붙임'],
            ['type', "'button' | 'submit'", 'button', '폼 제출 버튼만 submit'],
          ]}
        />
        <Text>
          <p>
            링크를 버튼 모양으로 보여 줄 때는 <Code>buttonClass()</Code>를 씁니다.
          </p>
        </Text>
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/components/menu-button', label: '메뉴 버튼', text: '방법이 여러 개인 액션을 버튼 하나로' },
            { to: '/components/dialog', label: '다이얼로그', text: '되돌릴 수 없는 액션을 한 번 더 확인' },
            { to: '/foundations/interaction', label: '상호작용 상태', text: '올림, 누름, 포커스, 비활성' },
            { to: '/writing', label: '화면 문구', text: '버튼 라벨 쓰는 법' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 메뉴 버튼 ───────── */

export function MenuButtonPage() {
  return (
    <DocPage group={G} title="메뉴 버튼" source={['components/ui/MenuButton.tsx']} lead="메뉴 버튼을 누르면 선택할 항목이 펼쳐집니다.">
      <Preview caption="눌러서 열고, 키보드 위아래 화살표로 옮길 수 있습니다.">
        <div className="flex min-h-40 items-start">
          <MenuButton
            label="장학생 등록"
            icon={<Plus size={16} strokeWidth={2} aria-hidden />}
            size="compact"
            placement="bottom"
            items={[
              { to: '/components/menu-button', label: '한 명 등록', description: '이름, 이메일, 학교를 입력해 등록해요' },
              { to: '/components/menu-button', label: '엑셀로 여러 명 등록', description: '양식에 채운 명단을 한 번에 올려요' },
            ]}
          />
        </div>
      </Preview>

      <Section title="사용 시점">
        <UseWhen
          yes={[
            '같은 일을 하는 방법이 여러 개일 때: 장학생 등록(한 명 / 엑셀로 여러 명)',
            '자주 쓰지 않는 만들기 액션',
            '한 행에 작업이 여러 개라 버튼을 늘어놓기 어려울 때: 요청 상태 바꾸기',
          ]}
          no={[
            <>
              화면의 결정 하나(제출하기 등). <Link to="/components/button">Primary 버튼</Link>으로 둡니다
            </>,
            <>
              목록 필터. <Link to="/components/filter-chips">필터 칩</Link>을 씁니다
            </>,
            '항목이 하나뿐일 때. 그 항목을 버튼으로 둡니다',
          ]}
        />
      </Section>

      <Section title="구성 요소">
        <Anatomy
          parts={[
            ['버튼', '무엇을 하는지 이름과 아래 화살표. 기본은 Primary 버튼, 32px'],
            ['항목 이름', '선택하면 일어나는 일. 동사로 끝냄'],
            ['항목 설명', '선택할 때 헷갈리지 않게 한 줄. 없어도 됨'],
          ]}
        >
          <div className="flex flex-col items-start gap-3">
            <Mark n={1} side="right">
              <Button size="compact" variant="primary">
                <Plus size={16} strokeWidth={2} aria-hidden />
                장학생 등록
                <ChevronDown size={16} strokeWidth={2} aria-hidden />
              </Button>
            </Mark>
            <div className="flex w-72 max-w-full flex-col rounded-lg bg-surface p-1 shadow-2">
              <div className="flex flex-col gap-0.5 rounded-md px-3 py-2.5">
                <Mark n={2} side="left">
                  <span className="text-label">한 명 등록</span>
                </Mark>
                <Mark n={3} side="left">
                  <span className="text-caption text-ink-3">이름, 이메일, 학교를 입력해 등록해요</span>
                </Mark>
              </div>
              <div className="flex flex-col gap-0.5 rounded-md px-3 py-2.5">
                <span className="text-label">엑셀로 여러 명 등록</span>
                <span className="text-caption text-ink-3">양식에 채운 명단을 한 번에 올려요</span>
              </div>
            </div>
          </div>
        </Anatomy>
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={['항목은 이름과 설명 한 줄입니다.', '화면 아래에 있는 버튼은 위로 펼칩니다.', '항목은 많아도 5개까지 둡니다. 그보다 많으면 화면을 나눕니다.']}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="버튼에서 아래 화살표는 첫 항목, 위 화살표는 마지막 항목으로 엽니다. 메뉴 안에서는 위아래, Home, End로 옮기고 Enter로 선택합니다. Esc로 닫으면 버튼으로 돌아갑니다."
          reader={
            <>
              버튼은 <Code>aria-haspopup</Code>와 <Code>aria-expanded</Code>로 메뉴가 있는지, 열렸는지 알립니다. 항목은 <Code>menuitem</Code>입니다.
            </>
          }
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['label', 'string', '', '버튼 라벨'],
            ['items', '{ label, description?, to | onSelect }[]', '', '항목. 화면을 옮기면 to, 그 자리에서 하면 onSelect'],
            ['placement', "'top' | 'bottom'", 'bottom', '펼치는 방향. 화면 아래에 있으면 top'],
            ['align', "'start' | 'end'", 'end', '메뉴를 버튼 왼쪽과 오른쪽 중 어디에 맞출지'],
            ['icon', 'ReactNode', '', '글자 앞 아이콘'],
            ['variant', '버튼과 같음', 'primary', '버튼 종류'],
            ['size', '버튼과 같음', 'compact', '버튼 높이'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/components/button', label: '버튼', text: '액션이 하나일 때' },
            { to: '/patterns/import', label: '엑셀 일괄 등록', text: '메뉴 버튼으로 들어가는 등록 흐름' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 상태 배지와 태그 ───────── */

export function BadgePage() {
  return (
    <DocPage
      group={G}
      title="상태 배지와 태그"
      source={['components/ui/StatusBadge.tsx', 'components/ui/ScholarStatusBadge.tsx', 'components/ui/RequestStatusBadge.tsx', 'components/ui/Tag.tsx']}
      lead="상태 배지는 점과 글자로 지금 상태를 알립니다. 태그는 상태와 따로 붙는 짧은 표시입니다."
    >
      <Section title="사용 시점">
        <UseWhen
          yes={['제출, 장학생, 요청처럼 정해진 상태값을 보여 줄 때', '상태와 따로 알아야 하는 사실: 마감까지 남은 날, 서류와 다름, 마감 후 제출(태그)']}
          no={[
            <>
              눌러서 필터하는 용도. <Link to="/components/filter-chips">필터 칩</Link>을 씁니다
            </>,
            <>
              목록 행의 보조 표시가 여러 개일 때. <Link to="/components/table">비고 열</Link>에 아이콘과 작은 텍스트로 둡니다
            </>,
            '긴 설명. 배지는 두 글자에서 네 글자 이름만 넣습니다',
          ]}
        />
      </Section>

      <Section title="구성 요소">
        <Anatomy
          parts={[
            ['점', '상태의 색. 미제출과 휴학은 빈 점이라 색을 구분하기 어려워도 모양으로 읽힘'],
            ['라벨', '상태 이름. 화면 어디서나 같은 말'],
            ['배경', '누군가 손대야 하는 상태에만 색 배경. 끝났거나 평범하면 회색'],
          ]}
        >
          <div className="flex flex-wrap items-center gap-8">
            <span className="inline-flex h-badge-h items-center gap-1.5 rounded-sm bg-warning-bg px-2 text-overline tracking-normal whitespace-nowrap text-warning-text">
              <Mark n={1}>
                <span className="size-1.5 rounded-full bg-warning-dot" />
              </Mark>
              <Mark n={2}>보완 필요</Mark>
            </span>
            <Mark n={3} side="right">
              <StatusBadge status="SUBMITTED" />
            </Mark>
          </div>
        </Anatomy>
      </Section>

      <Section title="제출 상태">
        <Preview>
          <div className="flex flex-wrap gap-3">
            {(['NOT_SUBMITTED', 'DRAFT', 'SUBMITTED', 'REVISION_REQUIRED', 'CONFIRMED'] as const).map((s) => (
              <StatusBadge key={s} status={s} />
            ))}
          </div>
        </Preview>
        <RuleTable
          head={['상태', '서버 값', '누가 할 일']}
          rows={[
            ['미제출', <Code key="1">NOT_SUBMITTED</Code>, '장학생'],
            ['작성 중', <Code key="2">DRAFT</Code>, '장학생'],
            [
              '검토 대기',
              <>
                <Code>SUBMITTED</Code> <Code>RESUBMITTED</Code>
              </>,
              '담당자',
            ],
            ['보완 필요', <Code key="4">REVISION_REQUIRED</Code>, '장학생'],
            ['확인 완료', <Code key="5">CONFIRMED</Code>, '없음'],
          ]}
        />
      </Section>

      <Section title="장학생 상태">
        <Preview>
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              {(['ENROLLED', 'LEAVE', 'COMPLETED', 'WITHDRAWN'] as const).map((s) => (
                <ScholarStatusBadge key={s} status={s} />
              ))}
            </div>
            <div className="flex flex-wrap gap-6">
              {(['ENROLLED', 'LEAVE', 'COMPLETED', 'WITHDRAWN'] as const).map((s) => (
                <ScholarStatusBadge key={s} status={s} plain />
              ))}
            </div>
          </div>
        </Preview>
        <Text>
          <p>
            휴대폰 목록 행처럼 좁은 자리에서는 배경 없이 텍스트만 쓰는 <Code>plain</Code>을 씁니다.
          </p>
        </Text>
      </Section>

      <Section title="요청 상태">
        <Preview>
          <div className="flex flex-wrap gap-3">
            {(['DRAFT', 'IN_PROGRESS', 'CLOSED'] as const).map((s) => (
              <RequestStatusBadge key={s} status={s} />
            ))}
          </div>
        </Preview>
      </Section>

      <Section title="태그">
        <Preview>
          <div className="flex flex-wrap gap-3">
            <Tag tone="warning">D-2</Tag>
            <Tag tone="warning">3일 지남</Tag>
            <Tag tone="danger">서류와 다름</Tag>
            <Tag>마감 후</Tag>
          </div>
        </Preview>
        <RuleTable
          head={['색', '쓰는 곳']}
          rows={[
            [<Code key="d">danger</Code>, '실제 문제: 서류와 다른 값, F 과목'],
            [<Code key="w">warning</Code>, '마감 3일 안(D-3 ~ D-day), 마감 지남, 로그인 잠김'],
            [<Code key="n">neutral</Code>, '문제가 아닌 사실: 마감 뒤 제출(허용된 일)'],
          ]}
        />
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={[
            '배경색은 누군가 손대야 하는 상태(검토 대기, 보완 필요, 중단)에만 깔고, 끝났거나 평범한 상태(확인 완료, 재학)는 회색 배경에 색 점만 둡니다.',
            '배지에는 아이콘을 넣지 않습니다.',
            '배지는 누를 수 없습니다. 필터는 필터 칩으로 합니다.',
            '모르는 값이 오면 그 값을 회색 배지로 보여 목록이 깨지지 않게 합니다.',
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'msubs.webp', alt: '제출 현황 목록. 상태 열에 배지', caption: '제출 현황 상태 열' },
            { src: 'm_tasks.webp', alt: '휴대폰 내 할 일. 카드마다 상태 배지와 마감 지남 태그', caption: '내 할 일 카드', phone: true },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          reader="점은 꾸밈이라 스크린 리더가 읽지 않고 상태 이름만 읽습니다. 배지는 눌리지 않아 포커스를 받지 않습니다."
          visual="색으로만 구분하지 않습니다. 미제출과 휴학은 빈 점, 나머지는 채운 점이고 언제나 글자가 같이 있습니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['StatusBadge status', 'SubmissionStatus', '', '제출 상태. 모르는 값은 그 값을 회색 배지로'],
            ['ScholarStatusBadge plain', 'boolean', 'false', '배경 없이 텍스트만(휴대폰 목록 행)'],
            ['Tag tone', "'danger' | 'warning' | 'neutral'", 'neutral', '태그 색'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/components/filter-chips', label: '필터 칩', text: '상태별로 목록 나눠 보기' },
            { to: '/foundations/color', label: '색', text: '상태 색의 뜻' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 입력 항목 ───────── */

export function FieldPage() {
  const [gpa, setGpa] = useState('4.7')
  const tooBig = Number(gpa) > 4.5
  return (
    <DocPage
      group={G}
      title="입력 항목"
      source={['components/form/LabeledField.tsx', 'components/form/fieldClass.ts', 'components/form/FormError.tsx']}
      lead="입력 항목은 라벨, 입력 필드, 도움말이나 오류 문구를 한 묶음으로 보여 줍니다."
    >
      <Preview surface>
        <div className="flex max-w-md flex-col gap-6">
          <LabeledField label="학기 평점" required hint="예: 3.85">
            {(p) => <input {...p} inputMode="decimal" defaultValue="3.75" className={cn(fieldControl, 'max-w-40 tabular-nums', fieldBorder(false))} />}
          </LabeledField>
          <LabeledField
            label="학기 평점"
            required
            error={tooBig ? '만점 기준(4.5)보다 커요. 평점이나 만점 기준을 확인해 주세요.' : undefined}
            hint="값을 4.5 이하로 바꿔 보세요"
          >
            {(p) => (
              <input
                {...p}
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                inputMode="decimal"
                className={cn(fieldControl, 'max-w-40 tabular-nums', fieldBorder(tooBig))}
              />
            )}
          </LabeledField>
          <LabeledField label="기수" required>
            {(p) => (
              <SelectBox>
                <select {...p} className={cn(fieldControl, 'appearance-none pr-10', fieldBorder(false))}>
                  <option>2026년 선발</option>
                  <option>2025년 선발</option>
                </select>
              </SelectBox>
            )}
          </LabeledField>
          <div className="flex flex-col gap-2">
            <span className="text-label">이메일</span>
            <div className="flex min-h-control-h items-center rounded-md bg-surface-sunken px-4 text-ink-2">hong@example.com</div>
            <span className="text-caption text-ink-3">바꿀 수 없는 값은 회색 칸으로 보여 줍니다</span>
          </div>
        </div>
      </Preview>

      <Section title="사용 시점">
        <UseWhen
          yes={['사용자가 값을 써넣거나 고르는 모든 폼: 제출 화면, 장학생 등록, 요청 만들기', '정해진 값 중 하나를 선택하는 칸(드롭다운)']}
          no={[
            <>
              필수이고 선택지가 3개 이하일 때. <Link to="/components/selection">라디오</Link>로 펼쳐 보여 줍니다
            </>,
            '목록 위 필터. 아래 "필터 줄" 모양을 씁니다',
            '바꿀 수 없는 값을 입력 필드처럼 보이게 하기. 회색 칸(읽기 전용)으로 둡니다',
          ]}
        />
      </Section>

      <Section title="구성 요소">
        <Anatomy
          surface
          parts={[
            ['라벨', '입력 필드 위. 필수는 라벨 뒤 별표(*)'],
            ['입력 필드', '높이 44px, 폼 폭을 가득 채움. 숫자 칸은 좁게'],
            ['도움말 또는 오류', '칸 아래 한 줄. 오류가 있으면 도움말 자리에 빨간 텍스트'],
          ]}
        >
          <div className="flex max-w-sm flex-col gap-2">
            <Mark n={1} side="left">
              <span className="text-label">
                학기 평점<span className="ml-0.5 text-kt-red-text">*</span>
              </span>
            </Mark>
            <Mark n={2} side="left" className="w-full">
              <input readOnly value="4.7" className={cn(fieldControl, 'tabular-nums', fieldBorder(true))} />
            </Mark>
            <Mark n={3} side="left">
              <span className="text-caption text-danger-text">만점 기준(4.5)보다 커요.</span>
            </Mark>
          </div>
        </Anatomy>
        <RuleTable
          head={['부분', '규칙']}
          rows={[
            ['라벨', '입력 필드 위. 필수 항목은 라벨 뒤에 빨간 별표(*), 스크린 리더에는 "(필수)"'],
            ['입력 필드', '높이 44px, 테두리 line-input, 올리면 line-input-hover로 진해짐. 입력 중에는 검정 2px 선과 shadow-1. 포커스 링은 테두리 자리에'],
            ['도움말', '칸 아래 caption. 자주 틀리는 점을 미리 막는 문구. 예시는 칸 안이 아니라 여기에 씀'],
            ['오류', '테두리 danger-line, 칸 아래 빨간 텍스트. 무엇이 틀렸는지와 고치는 법'],
            ['읽기 전용', 'surface-sunken 배경, 테두리 없음'],
          ]}
        />
      </Section>

      <Section title="필터 줄">
        <Text>목록 위 필터 줄의 입력 필드는 폼과 다르게 그립니다. 칩과 같은 32px, 테두리 없이 연한 배경이라 폼처럼 무거워 보이지 않습니다.</Text>
        <Preview>
          <div className="flex max-w-xl flex-wrap gap-2">
            <div className="relative w-36">
              <select className={cn(filterField, 'appearance-none pr-8')}>
                <option>전체 기수</option>
              </select>
            </div>
            <div className="relative min-w-48 flex-1">
              <Search size={16} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3" aria-hidden />
              <input placeholder="이름, 이메일" aria-label="찾기" className={cn(filterField, 'pl-9')} />
            </div>
          </div>
        </Preview>
      </Section>

      <Section title="폼 오류">
        <Text>로그인이나 다이얼로그처럼 작은 폼에서 서버가 실패하면, 상자 없이 버튼 가까이에 한 줄로 알립니다.</Text>
        <Preview surface>
          <FormError>이메일이나 비밀번호가 맞지 않아요.</FormError>
        </Preview>
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={[
            '휴대폰 같은 터치 기기의 입력 필드 텍스트는 16px입니다. 16px보다 작으면 iOS Safari가 칸을 누를 때 화면을 확대합니다.',
            '정해진 값 중 하나를 선택하는 칸은 직접 입력 대신 선택으로 받습니다. 필수이고 선택지가 3개 이하면 라디오로 펼쳐 보여 줍니다.',
            '숫자 칸은 넣을 글자 수에 맞게 좁게, 단위는 칸 뒤에 둡니다.',
            '연락처는 입력하는 동안 010-1234-5678 모양으로 맞추고, 서버에는 숫자만 보냅니다. 계좌번호는 쓴 모양 그대로 두고 숫자만 보냅니다.',
            '학교처럼 목록에서 고르는 칸은 콤보박스입니다. 입력하면 찾고, 목록에 없으면 쓴 그대로 둡니다.',
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'm_submit.webp', alt: '휴대폰 제출 화면의 입력 항목', caption: '제출 화면', phone: true },
            { src: 'login.webp', alt: '로그인 화면의 이메일과 비밀번호 칸', caption: '로그인' },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="라벨을 누르면 입력 필드로 포커스가 갑니다."
          reader={
            <>
              필수는 <Code>aria-required</Code>, 오류는 <Code>aria-invalid</Code>로 알립니다. 도움말과 오류 문구는 <Code>aria-describedby</Code>로 입력 필드에
              이어 함께 읽힙니다. 별표 대신 "(필수)"를 읽습니다.
            </>
          }
          todo={[
            '제출에 실패하면 첫 오류 칸으로 포커스를 옮깁니다.',
            'LabeledField가 주는 id와 aria 속성을 입력 필드에 그대로 넘깁니다. 직접 만든 칸에 빠뜨리면 라벨과 오류가 읽히지 않습니다.',
          ]}
          visual="입력 필드 테두리 line-input은 흰 배경에서 1.6:1로 옅습니다(디자인 결정). 그래서 라벨을 늘 칸 위에 두고, 입력 중에는 검정 2px 선으로 바뀝니다. 오류는 빨간 테두리와 텍스트를 함께 씁니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['label', 'string', '', '라벨'],
            ['required', 'boolean', 'false', '필수 표시와 aria-required'],
            ['hint', 'string', '', '도움말'],
            ['error', 'string', '', '오류 문구. 있으면 도움말 대신 보임'],
            ['children', '(props) => ReactNode', '', '입력 필드를 그리는 함수. 받은 id와 aria 속성을 입력 필드에 넘김'],
          ]}
        />
        <Text>
          <p>
            입력 필드 모양은 <Code>fieldControl</Code>과 <Code>fieldBorder(오류 여부)</Code>, 필터 줄은 <Code>filterField</Code>를 씁니다.
          </p>
        </Text>
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/components/selection', label: '체크박스와 라디오', text: '여러 개 선택, 적은 선택지 중 하나' },
            { to: '/patterns/submit', label: '저장과 제출', text: '입력 항목이 모인 제출 흐름' },
            { to: '/writing/errors', label: '오류 문구', text: '칸 아래 오류 쓰는 법' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 체크박스와 라디오 ───────── */

export function SelectionPage() {
  const [scale, setScale] = useState('4.5')
  const [checked, setChecked] = useState([true, false, false])
  const all = checked.every(Boolean)
  const some = checked.some(Boolean) && !all
  return (
    <DocPage
      group={G}
      title="체크박스와 라디오"
      source={['components/form/Checkbox.tsx', 'components/form/Radio.tsx']}
      lead="체크박스는 여러 개를, 라디오는 하나를 고릅니다. 브라우저마다 기본 모양이 달라 직접 그립니다."
    >
      <Section title="사용 시점">
        <UseWhen
          yes={['체크박스: 표에서 여러 행 선택, 켜고 끄는 항목 하나', '라디오: 필수이고 선택지가 3개 이하일 때(만점 기준 4.5 / 4.3)']}
          no={[
            <>
              선택지가 4개 이상이거나 비워 둘 수 있을 때. <Link to="/components/field">드롭다운</Link>을 씁니다
            </>,
            <>
              목록 필터. <Link to="/components/filter-chips">필터 칩</Link>을 씁니다
            </>,
          ]}
        />
      </Section>

      <Section title="체크박스">
        <Preview surface>
          <div className="flex max-w-sm flex-col">
            <label className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-line-subtle">
              <Checkbox checked={all} indeterminate={some} onChange={() => setChecked(checked.map(() => !all))} />
              <span className="text-label">모두 고르기</span>
            </label>
            {['김민서', '윤시우', '권지호'].map((n, i) => (
              <label key={n} className="flex min-h-11 cursor-pointer items-center gap-3">
                <Checkbox checked={checked[i]} onChange={() => setChecked(checked.map((v, j) => (j === i ? !v : v)))} />
                {n}
              </label>
            ))}
          </div>
        </Preview>
        <Rules
          items={[
            '일부만 선택하면 가로줄로 보입니다(테이블 헤더의 모두 고르기).',
            '선택하면 검정 배경에 흰 체크입니다.',
            '보이는 크기는 16px이고, 누르는 영역은 감싸는 줄 전체입니다.',
          ]}
        />
      </Section>
      <Section title="라디오">
        <Preview surface>
          <div role="radiogroup" aria-label="만점 기준" className="flex gap-6">
            {['4.5', '4.3'].map((v) => (
              <label key={v} className="flex min-h-control-h cursor-pointer items-center gap-2">
                <Radio name="scale" value={v} checked={scale === v} onChange={() => setScale(v)} />
                {v}
              </label>
            ))}
          </div>
        </Preview>
        <Rules
          items={[
            '필수이고 선택지가 3개 이하일 때만 씁니다. 그보다 많거나 비울 수 있어야 하면 드롭다운을 씁니다(라디오는 선택한 것을 비울 수 없음).',
            '선택지는 가로로 나란히, 사이 24px입니다.',
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="체크박스는 Space로 켜고 끕니다. 라디오는 묶음 안에서 화살표로 옮기며 선택합니다."
          reader={
            <>
              브라우저 기본 <Code>input</Code>을 그대로 쓰고 모양만 덮어서, 스크린 리더가 선택 상태와 일부 선택(indeterminate)을 그대로 읽습니다.
            </>
          }
          todo={['라디오 묶음에는 role="radiogroup"과 aria-label을 붙입니다.', 'label로 감싸 줄 전체를 누를 수 있게 하고, 줄 높이는 44px로 둡니다.']}
          visual="테두리 line-control은 흰 배경에서 3:1 이상입니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['Checkbox indeterminate', 'boolean', 'false', '일부만 선택(가로줄)'],
            ['Checkbox, Radio', 'input 속성', '', 'checked, onChange, name, value를 그대로 받음'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/components/table', label: '데이터 테이블', text: '행 선택과 선택 바' },
            { to: '/components/field', label: '입력 항목', text: '드롭다운' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 필터 칩 ───────── */

export function FilterChipsPage() {
  const [v, setV] = useState<string | null>(null)
  return (
    <DocPage
      group={G}
      title="필터 칩"
      source={['components/ui/FilterChips.tsx']}
      lead="필터 칩은 목록을 상태별로 나눠 봅니다. 하나만 선택할 수 있고, 선택된 칩은 검정 배경입니다."
    >
      <Preview>
        <FilterChips
          label="제출 상태"
          value={v}
          onChange={setV}
          items={[
            { value: null, label: '전체', count: 94 },
            { value: 'n', label: '미제출', count: 22 },
            { value: 'w', label: '검토 대기', count: 46 },
            { value: 'r', label: '보완 필요', count: 5 },
            { value: 'c', label: '확인 완료', count: 21 },
          ]}
        />
      </Preview>
      <Section title="사용 시점">
        <UseWhen
          yes={['목록을 상태 하나로 나눠 볼 때: 제출 현황, 내 할 일, 요청 관리, 장학생', '칩마다 건수를 같이 보여 주고 싶을 때']}
          no={[
            '여러 조건을 동시에 선택할 때. 드롭다운 여러 개로 된 필터 줄을 씁니다',
            <>
              무언가를 할 때. <Link to="/components/button">버튼</Link>을 씁니다
            </>,
            '선택지가 7개를 넘을 때. 드롭다운을 씁니다',
          ]}
        />
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={[
            '높이 32px, 둥근 모서리, 테두리 없음. 선택하지 않은 칩은 연한 회색 배경입니다.',
            '건수가 있으면 이름 뒤에 숫자를 붙입니다.',
            '휴대폰에서 칩이 넘치면 줄을 바꾸지 않고 가로로 밀어 봅니다.',
            '고른 값은 주소에 남겨 새로고침과 링크 공유에도 유지합니다.',
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'msubs.webp', alt: '제출 현황 위의 상태 칩', caption: '제출 현황' },
            { src: 'scholars.webp', alt: '장학생 목록 위의 상태 칩', caption: '장학생 목록' },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="Tab으로 칩 하나씩 옮기고 Enter나 Space로 선택합니다."
          reader={
            <>
              묶음은 <Code>role="group"</Code>과 이름(예: 제출 상태), 선택된 칩은 <Code>aria-pressed</Code>로 알립니다.
            </>
          }
          todo={['label에 무엇으로 나누는지 이름을 넣습니다(예: 제출 상태).']}
          visual="선택된 칩은 검정 배경에 흰 텍스트로 바뀌어서, 색을 구분하기 어려워도 알아볼 수 있습니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['label', 'string', '', '묶음 이름(스크린 리더)'],
            ['items', '{ value, label, count? }[]', '', '칩. 전체는 value null'],
            ['value, onChange', 'T, (v: T) => void', '', '고른 값, 바꿀 때 부르는 함수'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/patterns/list', label: '목록', text: '필터 줄과 표가 놓이는 자리' },
            { to: '/components/badge', label: '상태 배지', text: '칩 이름과 같은 상태 이름' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 데이터 테이블 ───────── */

const people = [
  { name: '김민서', cohort: '2025년 선발', school: '한양대학교', status: 'SUBMITTED' as const, gpa: '3.77', at: '11월 20일 17:16' },
  { name: '서지호', cohort: '2025년 선발', school: '충남대학교', status: 'SUBMITTED' as const, gpa: '3.03', at: '11월 20일 19:22', diff: true },
  { name: '최주원', cohort: '2025년 선발', school: '전남대학교', status: 'REVISION_REQUIRED' as const, gpa: '3.40', at: '11월 21일 10:05', late: true },
  { name: '이도윤', cohort: '2026년 선발', school: '서울과학기술대학교', status: 'NOT_SUBMITTED' as const },
]

export function TablePage() {
  const [sort, setSort] = useState<Sort>(null)
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(20)
  return (
    <DocPage
      group={G}
      title="데이터 테이블"
      source={['components/ui/SortHeader.tsx', 'components/ui/RowNote.tsx', 'components/ui/Pagination.tsx', 'components/ui/PageSizeSelect.tsx']}
      lead="데이터 테이블은 담당자 목록(장학생 명단, 요청 관리, 제출 현황)에 쓰는 한 줄 표입니다. 열 순서와 정렬을 모든 목록에서 같게 둡니다."
    >
      <Preview caption="열 이름을 누르면 정렬됩니다. 마우스를 올리면 행 전체가 반응합니다.">
        <div className="overflow-x-auto rounded-lg bg-surface">
          <div className="min-w-[54rem]">
            <div className="flex h-10 items-center gap-4 border-b border-line-subtle px-6 text-label-sm text-ink-3">
              <span className="w-28">
                <SortHeader label="이름" sortKey="name" sort={sort} onSort={setSort} />
              </span>
              <span className="w-28">상태</span>
              <span className="w-28">기수</span>
              <span className="min-w-32 flex-1">학교</span>
              <span className="w-16 text-right">
                <SortHeader label="평점" sortKey="gpa" sort={sort} onSort={setSort} align="end" />
              </span>
              <span className="w-32 text-right">제출 일시</span>
              <span className="w-24 pl-4">비고</span>
            </div>
            {people.map((p) => (
              <div key={p.name} className="flex h-row-h items-center gap-4 border-b border-line-subtle px-6 last:border-b-0 hover:bg-surface-hover">
                <span className="w-28 truncate text-body-strong">{p.name}</span>
                <span className="w-28">
                  <StatusBadge status={p.status} />
                </span>
                <span className="w-28 text-ink-2">{p.cohort}</span>
                <span className="min-w-32 flex-1 truncate text-ink-2">{p.school}</span>
                <span className="w-16 text-right tabular-nums">{p.gpa ?? <span className="text-ink-3">–</span>}</span>
                <span className="w-32 text-right text-ink-2 tabular-nums">{p.at ?? '–'}</span>
                <span className="flex w-24 flex-col items-start pl-4">
                  {p.late && <RowNote icon={Clock}>마감 후</RowNote>}
                  {p.diff && (
                    <RowNote icon={FileWarning} tone="warning">
                      서류와 다름
                    </RowNote>
                  )}
                  {!p.late && !p.diff && p.status !== 'NOT_SUBMITTED' && <ChevronRight size={16} className="text-ink-3" aria-hidden />}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4 max-md:grid-cols-1">
          <span />
          <Pagination page={page} lastPage={5} onChange={setPage} />
          <div className="flex justify-end">
            <PageSizeSelect value={size} options={[20, 50, 100]} unit="명" onChange={setSize} />
          </div>
        </div>
      </Preview>

      <Section title="사용 시점">
        <UseWhen
          yes={['같은 모양의 항목을 여러 개 비교할 때: 장학생 명단, 제출 현황, 요청 관리', '정렬, 고르기, 페이지 나누기가 필요할 때']}
          no={['장학생의 내 할 일처럼 항목이 적고 휴대폰에서 주로 볼 때. 카드 목록을 씁니다', '한 사람의 정보. 상세 화면의 이름과 값 묶음을 씁니다']}
        />
      </Section>

      <Section title="열 순서와 정렬">
        <RuleTable
          head={['순서', '열', '정렬', '폭']}
          rows={[
            ['1', '누구(이름, 요청 제목)', '왼쪽', '고정 또는 남는 폭'],
            ['2', '상태 배지', '왼쪽', '가장 긴 배지만큼'],
            ['3', '소속(기수, 학교)', '왼쪽', '기수는 고정, 학교는 남는 폭'],
            ['4', '숫자와 날짜(평점, 건수, 제출 일시)', '오른쪽, 고정폭 숫자', '가장 긴 값만큼'],
            ['5', '비고(마감 후, 서류와 다름, 잠김, 사용 중지)', '왼쪽', '맨 끝'],
          ]}
        />
        <Rules
          items={[
            '열 이름은 값과 같은 쪽에 맞춥니다.',
            '오른쪽 정렬 열 다음에 왼쪽 정렬 열이 오면 사이를 32px 띄웁니다.',
            '행 높이 52px, 행 구분선은 line-subtle입니다.',
            '행에서 배경색이 있는 것은 상태 배지 하나뿐입니다. 보조 표시는 비고 열에 아이콘과 작은 텍스트로 둡니다.',
          ]}
        />
      </Section>

      <Section title="비고">
        <Preview surface>
          <div className="flex flex-wrap gap-6">
            <RowNote icon={Clock}>마감 후</RowNote>
            <RowNote icon={FileWarning} tone="warning">
              서류와 다름
            </RowNote>
            <RowNote icon={Lock} tone="warning">
              잠김
            </RowNote>
            <RowNote icon={Ban}>사용 중지</RowNote>
          </div>
        </Preview>
      </Section>

      <Section title="정렬, 고르기, 페이지">
        <RuleTable
          head={['기능', '규칙']}
          rows={[
            ['정렬 헤더', '누를 때마다 오름차순 → 내림차순 → 기본 순서. 정렬 중인 열은 굵은 텍스트와 화살표. 주소에 sort=name,asc로 남김'],
            ['기본 순서', '담당자가 손댈 순서. 제출 현황은 오래 기다린 검토 대기가 먼저'],
            ['고르기', '헤더 행 맨 앞 체크박스는 이 페이지 전체. 선택하면 헤더 행이 "N명 고름"과 행동 버튼으로 바뀌고 높이는 그대로'],
            ['행', '행 전체가 링크. 열어 볼 내용이 없는 행(미제출)은 화살표 자리에 작업 버튼 하나'],
            ['페이지네이션', '표 아래 가운데. 칸 수 7개 고정. 지금 쪽은 연한 배경과 굵은 텍스트'],
            ['페이지당 개수', '같은 줄 오른쪽 20 / 50 / 100. 바꾸면 1쪽으로'],
            ['인원 수', '페이지 제목 옆 숫자'],
          ]}
        />
      </Section>

      <Section title="좁은 화면">
        <Rules
          items={[
            '1280px보다 좁으면 기수와 학교를 이름 아래 한 줄로 옮깁니다.',
            '휴대폰은 표 대신 두 줄 행입니다. 윗줄은 이름과 상태(글자만), 아랫줄은 기수와 학교, 오른쪽에 비고.',
            '휴대폰 헤더 행은 열 이름 대신 "모두 고르기"입니다.',
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'msubs.webp', alt: '제출 현황 표', caption: '제출 현황' },
            { src: 'scholars.webp', alt: '장학생 표', caption: '장학생 목록' },
            { src: 'mhome.webp', alt: '담당자 홈의 처리할 요청 표', caption: '담당자 홈' },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="정렬 헤더와 페이지 번호는 Tab으로 옮겨 Enter로 누릅니다. 불러오는 동안에는 aria-disabled로 누름만 막아 포커스가 빠지지 않습니다."
          reader={
            <>
              정렬 헤더는 "이름, 오름차순으로 정렬됨"처럼 지금 상태를 이름에 붙여 읽습니다. 지금 페이지는 <Code>aria-current="page"</Code>입니다. 비고 아이콘은
              읽지 않고 글자만 읽습니다.
            </>
          }
          todo={[
            '행 전체를 링크로 만들 때 링크 글자는 이름 열에 둡니다. 스크린 리더가 행을 이름으로 읽습니다.',
            '불러오는 중에는 Pagination과 SortHeader에 disabled를 넘깁니다.',
          ]}
          visual="숫자 열은 고정폭 숫자(tabular-nums)로 자리를 맞춥니다. 행에 올리면 행 전체 배경이 바뀝니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['SortHeader label, sortKey', 'string, string', '', '열 이름과 주소에 남길 정렬 키'],
            ['SortHeader sort, onSort', 'Sort, (s) => void', '', '지금 정렬, 정렬을 바꿀 때 부르는 함수'],
            ['SortHeader align', "'start' | 'end'", 'start', '숫자 열은 end'],
            ['Pagination page, lastPage, onChange', 'number, number, (p) => void', '', '페이지네이션'],
            ['RowNote icon, tone', "LucideIcon, 'neutral' | 'warning'", 'neutral', '비고 한 줄'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/patterns/list', label: '목록', text: '제목, 필터 줄, 표, 아래 줄의 순서' },
            { to: '/components/filter-chips', label: '필터 칩', text: '표 위에서 상태별로 나누기' },
            { to: '/components/badge', label: '상태 배지와 태그', text: '상태 열' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 다이얼로그 ───────── */

export function DialogPage() {
  const [confirm, setConfirm] = useState(false)
  const [form, setForm] = useState(false)
  const toast = useToast()
  return (
    <DocPage
      group={G}
      title="다이얼로그"
      source={['components/ui/ConfirmDialog.tsx', 'components/ui/FormDialog.tsx']}
      lead="다이얼로그는 되돌릴 수 없는 액션을 한 번 더 확인하거나, 짧은 입력을 받습니다. 한 번에 하나만 엽니다."
    >
      <Preview>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" size="default" onClick={() => setConfirm(true)}>
            확인 다이얼로그 열기
          </Button>
          <Button size="default" onClick={() => setForm(true)}>
            입력 다이얼로그 열기
          </Button>
        </div>
      </Preview>
      <ConfirmDialog
        open={confirm}
        title="요청 공개하기"
        confirmLabel="공개하기"
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false)
          toast('요청을 공개했어요')
        }}
      >
        공개하면 2026년 선발 장학생 94명에게 요청이 보여요. 공개한 뒤에는 입력 항목을 바꿀 수 없어요.
      </ConfirmDialog>
      <FormDialog
        open={form}
        title="보완 요청 보내기"
        submitLabel="보완 요청 보내기"
        onCancel={() => setForm(false)}
        onSubmit={() => {
          setForm(false)
          toast('보완 요청을 보냈어요')
        }}
      >
        <LabeledField label="고칠 내용" required>
          {(p) => (
            <textarea
              {...p}
              rows={3}
              defaultValue="성적증명서의 평점과 입력한 평점이 달라요."
              className={cn(fieldControl, 'h-auto resize-y py-3', fieldBorder(false))}
            />
          )}
        </LabeledField>
      </FormDialog>

      <Section title="사용 시점">
        <UseWhen
          yes={[
            '되돌릴 수 없는 액션: 최종 제출, 확인 완료, 요청 공개, 파일 삭제',
            '짧은 입력: 보완 요청, 마감 연장, 상태 바꾸기',
            '저장하지 않은 내용이 있는데 화면을 떠날 때',
          ]}
          no={[
            <>
              결과 알림. <Link to="/components/toast">토스트</Link>를 씁니다
            </>,
            '긴 폼. 화면으로 만듭니다',
            '다이얼로그 위에 또 다이얼로그',
          ]}
        />
      </Section>

      <Section title="구성 요소">
        <Anatomy
          parts={[
            ['제목', '액션 이름: "요청 공개하기"'],
            ['설명', '무엇이 바뀌는지 한두 줄'],
            ['버튼', '취소(Secondary) 왼쪽, 실행(Primary) 오른쪽. 높이 40px'],
            ['뒤 배경', '검정 40%(scrim). 화면 뒤를 가림'],
          ]}
        >
          <div className="relative flex justify-center rounded-md bg-scrim p-8">
            <Mark n={4} side="right" className="absolute top-4 left-4">
              <span className="size-2" />
            </Mark>
            <div className="flex w-full max-w-sm flex-col gap-3 rounded-lg bg-surface p-6 shadow-3">
              <Mark n={1} side="left">
                <span className="text-title-2">요청 공개하기</span>
              </Mark>
              <Mark n={2} side="left">
                <span className="text-body text-ink-2">공개한 뒤에는 입력 항목을 바꿀 수 없어요.</span>
              </Mark>
              <div className="mt-3 flex justify-end">
                <Mark n={3} side="bottom">
                  <span className="flex gap-2">
                    <Button size="default">취소</Button>
                    <Button size="default" variant="primary">
                      공개하기
                    </Button>
                  </span>
                </Mark>
              </div>
            </div>
          </div>
        </Anatomy>
        <RuleTable
          head={['부분', '규칙']}
          rows={[
            ['폭', '440px. 좁은 화면에서는 양옆 여백을 두고 꽉 채움'],
            ['제목', '액션 이름: "보완 요청 보내기"'],
            ['설명', '무엇이 바뀌는지 한두 줄'],
            ['버튼', '오른쪽 아래, 취소(Secondary) 왼쪽, 실행(Primary) 오른쪽. 높이 40px. Primary 버튼 라벨은 제목과 같은 동사'],
            ['뒤 배경', '검정 40%(scrim)'],
          ]}
        />
      </Section>
      <Section title="사용 가이드">
        <Rules
          items={[
            'Primary 버튼 라벨은 제목과 같은 동사입니다. "확인", "예"를 쓰지 않습니다.',
            '처리 중에는 버튼과 Esc가 막혀 닫히지 않습니다.',
            '다이얼로그 안 오류는 원인이 된 칸 아래에 붙입니다.',
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="열리면 첫 입력 필드(없으면 취소 버튼)으로 포커스가 가고, 다이얼로그 밖으로 나가지 않습니다. Esc로 닫으면 연 버튼으로 돌아옵니다."
          reader={
            <>
              브라우저 기본 <Code>dialog</Code>를 씁니다. 제목은 <Code>aria-labelledby</Code>로 이어 열릴 때 읽힙니다. 확인 다이얼로그는 설명도{' '}
              <Code>aria-describedby</Code>로 이어 함께 읽힙니다.
            </>
          }
          todo={['처리 중에는 busy를 넘겨 닫히지 않게 합니다.', '다이얼로그 안 입력 필드가 있으면 첫 칸이 포커스를 받도록 순서를 맞춥니다.']}
          visual="뒤 화면을 어둡게 해서 다이얼로그에 눈이 가게 합니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['open, onCancel', 'boolean, () => void', '', '열려 있는지, 닫을 때 부르는 함수'],
            ['title', 'string', '', '액션 이름'],
            ['children', 'ReactNode', '', '본문. 확인 다이얼로그는 설명, 입력 다이얼로그는 입력 항목'],
            ['cancelLabel', 'string', '취소', '확인 다이얼로그의 취소 버튼 라벨'],
            ['confirmLabel / submitLabel', 'string', '', 'Primary 버튼 라벨. 제목과 같은 동사'],
            ['busy', 'boolean', 'false', '처리 중. 버튼과 닫기를 막음'],
            ['onConfirm / onSubmit', '() => void', '', 'ConfirmDialog는 확인, FormDialog는 입력 제출'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/patterns/feedback', label: '알림 선택', text: '다이얼로그, 토스트, 배너 중 무엇을 쓸지' },
            { to: '/components/toast', label: '토스트', text: '다이얼로그로 한 액션의 결과' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 배너 ───────── */

export function BannerPage() {
  return (
    <DocPage
      group={G}
      title="배너"
      source={['components/ui/Banner.tsx']}
      lead="배너는 화면 전체에 걸친 안내나 실패를 알립니다. 읽고 나서 할 일이 있는 내용이라 저절로 사라지지 않습니다."
    >
      <Preview surface>
        <div className="flex flex-col gap-3">
          <Banner tone="info" title="마감 연장을 받았어요">
            12월 5일 (금) 23:59까지 제출할 수 있어요.
          </Banner>
          <Banner tone="warning" title="보완 요청을 받았어요">
            고칠 항목만 다시 입력하고 제출해 주세요.
          </Banner>
          <Banner tone="danger" title="저장하지 못했어요" action={<Button size="compact">다시 시도</Button>}>
            서버에 연결하지 못했어요. 입력한 내용은 그대로 있어요.
          </Banner>
          <Banner tone="success" title="제출했어요">
            담당자가 확인하면 알려 드려요.
          </Banner>
        </div>
      </Preview>
      <Section title="사용 시점">
        <UseWhen
          yes={[
            '화면 전체와 관련된 실패: 저장하지 못했어요',
            '읽고 행동해야 하는 안내: 보완 요청을 받았어요, 마감 연장을 받았어요',
            '제출을 마친 화면처럼 결과를 크게 보여 줄 때',
          ]}
          no={[
            <>
              입력 필드 하나의 문제. <Link to="/components/field">칸 아래 오류</Link>로 씁니다
            </>,
            <>
              끝난 일의 짧은 결과. <Link to="/components/toast">토스트</Link>를 씁니다
            </>,
            <>
              담당자가 남긴 사유. <Link to="/components/revision-note">보완 요청 메모</Link>를 씁니다
            </>,
          ]}
        />
      </Section>

      <Section title="구성 요소">
        <Anatomy
          surface
          parts={[
            ['아이콘', '종류마다 다른 모양. 색과 함께 뜻을 알림'],
            ['제목', '일어난 일: "저장하지 못했어요"'],
            ['본문', '이유와 할 일. 텍스트 색은 ink-2'],
            ['액션 버튼', '없어도 됨. 다시 시도처럼 바로 할 일 하나'],
          ]}
        >
          <div className="flex items-start gap-3 rounded-md bg-danger-bg p-4">
            <Mark n={1}>
              <TriangleAlert size={20} strokeWidth={1.75} className="text-danger-text" />
            </Mark>
            <span className="flex flex-1 flex-col gap-1">
              <Mark n={2}>
                <span className="font-bold text-danger-text">저장하지 못했어요</span>
              </Mark>
              <Mark n={3} side="bottom">
                <span className="text-body text-ink-2">서버에 연결하지 못했어요. 입력한 내용은 그대로 있어요.</span>
              </Mark>
            </span>
            <Mark n={4}>
              <Button size="compact">다시 시도</Button>
            </Mark>
          </div>
        </Anatomy>
      </Section>

      <Section title="종류">
        <RuleTable
          head={['종류', '쓰는 곳']}
          rows={[
            [<Code key="d">danger</Code>, '실패. 사용자가 해야 할 일이 있음'],
            [<Code key="w">warning</Code>, '보완 요청을 받음, 마감이 가까움'],
            [<Code key="i">info</Code>, '알아 두면 되는 안내: 마감 연장, 마감 뒤 제출'],
            [<Code key="s">success</Code>, '제출을 마친 화면'],
          ]}
        />
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={[
            '색은 배경, 아이콘, 제목에만 씁니다. 본문은 ink-2라 긴 글 전체가 빨갛거나 주황으로 보이지 않습니다.',
            '제목은 일어난 일, 본문은 이유와 할 일입니다.',
            '실패는 배너, 성공은 토스트입니다. 실패를 토스트로 띄워 사라지게 하지 않습니다.',
            '한 화면에 배너는 하나만 둡니다.',
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          reader={
            <>
              위험(danger)은 스크린 리더가 바로 읽도록 <Code>role="alert"</Code>, 나머지는 <Code>role="status"</Code>입니다.
            </>
          }
          todo={['실패 배너를 띄우면 사용자가 볼 수 있게 화면 위로 스크롤합니다.']}
          visual="종류마다 아이콘 모양이 달라 색을 구분하기 어려워도 읽힙니다. 제목 색은 배경 위에서 4.5:1 이상입니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['tone', "'danger' | 'warning' | 'info' | 'success'", '', '종류'],
            ['title', 'ReactNode', '', '제목'],
            ['children', 'ReactNode', '', '본문'],
            ['action', 'ReactNode', '', '오른쪽 액션 버튼'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/patterns/feedback', label: '알림 선택', text: '배너와 다른 알림 중 무엇을 쓸지' },
            { to: '/writing/errors', label: '오류 문구', text: '배너 제목과 본문 쓰는 법' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 토스트 ───────── */

export function ToastPage() {
  const toast = useToast()
  return (
    <DocPage group={G} title="토스트" source={['components/ui/Toast.tsx']} lead="토스트는 끝난 일의 결과를 한 줄로 알리고 4초 뒤 사라집니다.">
      <Preview>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => toast('보완 요청을 보냈어요')}>토스트 띄우기</Button>
          <Button onClick={() => toast('2명의 상태를 수료로 바꿨어요')}>다른 문구</Button>
        </div>
      </Preview>
      <Section title="사용 시점">
        <UseWhen
          yes={['성공했는데 화면에 결과가 따로 보이지 않을 때: 보완 요청 보내기, 상태 바꾸기, 요청 공개']}
          no={[
            <>
              실패와 읽고 행동해야 하는 안내. <Link to="/components/banner">배너</Link>를 씁니다
            </>,
            '임시 저장. 버튼 옆에 저장한 시각을 남깁니다',
            '제출 완료처럼 결과를 크게 보여 줄 때. 성공 배너를 씁니다',
          ]}
        />
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={[
            '검정 배경에 흰 텍스트, 본문 가운데 아래(PC 24px, 휴대폰 16px 위).',
            'PC는 글자 길이만큼(최대 560px), 휴대폰은 전체 폭입니다.',
            '한 번에 하나. 새 알림이 오면 바꿔 끼웁니다. PC에서 마우스를 올려 두면 멈춥니다.',
            '문구는 "~했어요"로 끝냅니다.',
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          reader={
            <>
              알림 자리(<Code>role="status"</Code>)를 늘 그려 두고 글자만 바꿉니다. 처음부터 글자가 든 자리는 Safari VoiceOver가 읽지 않을 때가 있어서입니다.
            </>
          }
          todo={['토스트 문구에 꼭 알아야 하는 내용을 넣지 않습니다. 놓쳐도 화면에서 결과를 확인할 수 있어야 합니다.']}
          visual="4초 뒤 사라집니다. PC에서 마우스를 올리면 멈춰 다 읽을 수 있습니다."
        />
      </Section>

      <Section title="코드">
        <Text>
          <p>
            <Code>{'const toast = useToast()'}</Code> 다음 <Code>{"toast('보완 요청을 보냈어요')"}</Code>. 앱 맨 바깥에 <Code>ToastProvider</Code>가 있어야
            합니다.
          </p>
        </Text>
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/components/banner', label: '배너', text: '사라지지 않는 안내와 실패' },
            { to: '/patterns/feedback', label: '알림 선택', text: '어떤 알림을 쓸지' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 불러오는 중과 빈 화면 ───────── */

export function StatePage() {
  return (
    <DocPage
      group={G}
      title="불러오는 중과 빈 화면"
      source={['components/ui/StateView.tsx']}
      lead="불러오는 중과 빈 화면은 목록이 비었거나, 불러오는 중이거나, 불러오지 못했을 때 그 자리에 보여 줍니다."
    >
      <Section title="사용 시점">
        <UseWhen
          yes={['목록이나 카드 자리를 채우는 데이터가 없거나 아직 오지 않았을 때', '불러오기에 실패해 다시 시도가 필요할 때']}
          no={[
            <>
              저장이나 제출 실패. <Link to="/components/banner">배너</Link>를 씁니다
            </>,
            <>
              버튼을 누른 뒤 기다릴 때. <Link to="/components/button">버튼의 처리 중</Link>을 씁니다
            </>,
          ]}
        />
      </Section>

      <Section title="불러오는 중">
        <Preview caption="0.3초 안에 끝나면 보이지 않습니다.">
          <LoadingCards count={2} />
        </Preview>
      </Section>
      <Section title="비어 있음">
        <Preview>
          <EmptyState title="지금 해야 할 일이 없어요" icon={<Inbox size={24} strokeWidth={1.75} />}>
            새 요청이 열리면 여기에 보여요.
          </EmptyState>
        </Preview>
      </Section>
      <Section title="불러오기 실패">
        <Preview>
          <ErrorState error={new ApiError(0, { code: 'NETWORK_ERROR', message: '' })} onRetry={() => {}} />
        </Preview>
      </Section>
      <Section title="문구">
        <RuleTable
          head={['상황', '보여 줄 것', '예']}
          rows={[
            ['비어 있음', '이유 한 줄과 다음에 일어날 일', '아직 제출할 일이 없어요. 새 요청이 열리면 여기에 보여요.'],
            ['찾은 결과 없음', '검색어와 고칠 방법', '"홍길동"에 맞는 장학생이 없어요. 이름이나 이메일로 다시 찾아보세요.'],
            ['불러오기 실패', '무엇이 안 됐는지와 다시 시도', '서버에 연결하지 못했어요. [다시 시도]'],
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          reader={
            <>
              불러오는 중은 <Code>aria-busy</Code>와 "불러오는 중" 이름, 실패는 <Code>role="alert"</Code>로 알립니다. 빈 화면의 아이콘은 읽지 않습니다.
            </>
          }
          visual="0.3초 안에 끝나면 아예 보여 주지 않아 화면이 깜빡이지 않습니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['LoadingCards / LoadingRows count', 'number', '3 / 6', '카드 목록, 표 화면의 자리 표시'],
            ['EmptyState title, icon', 'string, ReactNode', '', '빈 화면. 본문은 children'],
            ['ErrorState error, onRetry', 'unknown, () => void', '', '실패. 오류 코드로 문구를 고름'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/writing/errors', label: '오류 문구', text: '실패 문구 쓰는 법' },
            { to: '/foundations/motion', label: '모션', text: '불러오는 중이 나타나는 시간' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 보완 요청 메모 ───────── */

export function RevisionNotePage() {
  return (
    <DocPage
      group={G}
      title="보완 요청 메모"
      source={['components/ui/RevisionNote.tsx']}
      lead="보완 요청 메모는 담당자가 남긴 보완 사유입니다. 경고 상자처럼 보이지 않게, 배경 없이 라벨과 텍스트로만 씁니다."
    >
      <Preview surface>
        <div className="flex max-w-md flex-col gap-4">
          <div className="flex items-center gap-2">
            <StatusBadge status="REVISION_REQUIRED" />
            <Tag tone="warning">D-2</Tag>
          </div>
          <p className="text-body-strong">2026학년도 1학기 성적증명서 제출</p>
          <div className="border-t border-line-subtle pt-4">
            <RevisionNote reason="성적증명서 사진이 흐려 평점이 보이지 않습니다. 원본 PDF로 다시 올려 주세요." hint="고칠 항목만 다시 입력하면 돼요." />
          </div>
        </div>
      </Preview>
      <Section title="사용 시점">
        <UseWhen
          yes={['장학생의 할 일 카드와 제출 화면에서 담당자가 남긴 보완 사유를 보여 줄 때', '담당자 검토 화면의 처리 이력']}
          no={[
            <>
              시스템이 알리는 안내. <Link to="/components/banner">배너</Link>를 씁니다
            </>,
            '장학생이 남긴 메모. 일반 글자로 둡니다',
          ]}
        />
      </Section>

      <Section title="사용 가이드">
        <Rules
          items={[
            '라벨 "담당자 보완 요청", 사유 본문, 필요하면 안내 한 줄 순서입니다.',
            '카드 안에 배경색 상자를 넣지 않습니다. 할 일 카드에서는 구분선 아래, 제출 화면에서는 제목 아래에 둡니다.',
            '주황은 라벨과 연필 아이콘에만 쓰고 사유 텍스트에는 쓰지 않습니다. 따로 놓일 때는 흰 카드(선 1px)로 감쌉니다.',
            '제출 화면에서 고칠 칸은 라벨 옆에 "고칠 항목"을 붙이고, 나머지 칸은 읽기 전용(자물쇠)입니다.',
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'm_tasks.webp', alt: '휴대폰 내 할 일 카드의 보완 요청 메모', caption: '내 할 일 카드', phone: true },
            { src: 'submit.webp', alt: '제출 화면 제목 아래 보완 요청 메모', caption: '제출 화면' },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          reader="라벨이 있어 스크린 리더도 누가 남긴 글인지 압니다. 연필 아이콘은 읽지 않습니다."
          visual="주황은 라벨에만 씁니다. 사유 본문은 기본 텍스트 색이라 길어도 읽기 쉽습니다."
        />
      </Section>

      <Section title="Props">
        <Props
          rows={[
            ['reason', 'ReactNode', '', '담당자가 쓴 사유'],
            ['hint', 'ReactNode', '', '사유 아래 안내 한 줄'],
            ['boxed', 'boolean', 'false', '따로 놓일 때 흰 카드로 감쌈'],
          ]}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/patterns/submit', label: '저장과 제출', text: '보완 요청을 받고 다시 내는 흐름' },
            { to: '/components/badge', label: '상태 배지', text: '보완 필요 상태' },
          ]}
        />
      </Section>
    </DocPage>
  )
}

/* ───────── 페이지 제목과 메뉴 ───────── */

export function NavigationPage() {
  return (
    <DocPage
      group={G}
      title="페이지 제목과 메뉴"
      source={[
        'components/ui/PageTitle.tsx',
        'components/brand/BrandLockup.tsx',
        'components/brand/Dinjae.tsx',
        'components/ui/MetaList.tsx',
        'app/layouts/ManagerLayout.tsx',
      ]}
      lead="페이지 제목과 메뉴는 모든 화면 위쪽에 같은 자리로 놓입니다. 담당자와 장학생 모두 검정 상단 바를 쓰고, 담당자는 상단 바 가운데에 메뉴를 둡니다."
    >
      <Section title="로고와 디인재 캐릭터">
        <Preview surface className="overflow-x-auto">
          <div className="flex flex-wrap items-end gap-10">
            <BrandLockup />
            <Specimen label="고개 내밀기">
              <Dinjae pose="peek" className="w-dinjae-peek" />
            </Specimen>
            <Specimen label="정면">
              <Dinjae pose="front" className="w-dinjae-front" />
            </Specimen>
          </div>
        </Preview>
        <Rules
          items={[
            'kt 로고는 재단 원본 그림을 쓰고, 서비스 이름은 KT 서체 Medium으로 한 줄에 둡니다.',
            '디인재 캐릭터는 재단 원본 그림에 움직임만 더합니다. 다시 그리지 않습니다.',
            '캐릭터는 로그인처럼 로그인 전 화면에만 둡니다.',
          ]}
        />
      </Section>
      <Section title="페이지 제목">
        <Preview surface>
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <PageTitle>장학생</PageTitle>
                <span className="text-title-1 text-ink-3 tabular-nums">94</span>
              </div>
              <Button variant="primary" size="default">
                <Send size={20} strokeWidth={1.75} aria-hidden />
                요청 만들기
              </Button>
            </div>
            <PageTitle description={<MetaList items={['2025년 선발', '마감 11월 25일 (수) 23:59']} />}>2026학년도 1학기 성적증명서 제출</PageTitle>
          </div>
        </Preview>
        <Rules
          items={[
            '제목은 왼쪽, 페이지 액션 버튼(40px)은 오른쪽, 세로 가운데입니다.',
            '설명이 없는 제목 줄은 40px 높이라, 화면을 옮겨도 제목과 아래 필터의 위치가 같습니다.',
            '목록의 인원 수는 제목 옆에 회색 숫자로 둡니다.',
            '메뉴 이름과 화면 제목은 똑같이 씁니다.',
          ]}
        />
      </Section>
      <Section title="짧은 정보 묶음">
        <Preview surface>
          <MetaList items={['2025년 선발', '한양대학교', '경영학과']} className="text-caption text-ink-3" />
        </Preview>
        <Text>짧은 정보 여러 개는 가운뎃점 같은 기호 없이 간격으로 나눕니다(MetaList).</Text>
      </Section>
      <Section title="상단 바">
        <RuleTable
          head={['부분', '규칙']}
          rows={[
            ['모양', '검정(header) 배경, 높이 40px(header-h), 텍스트는 KT 서체 Light 13px. 스크롤해도 위에 붙어 있음'],
            ['왼쪽', 'kt 로고(재단 원본 그림), 가는 세로선, 서비스 이름'],
            ['가운데', '담당자 메뉴: 홈, 요청 관리, 장학생. 선택한 항목 뒤의 둥근 옅은 배경이 옮겨 가며 미끄러짐. 장학생은 메뉴 없음'],
            ['오른쪽', '사용자 이름과 로그아웃. 장학생은 이름을 누르면 마이페이지로 감'],
            ['좁은 화면', '768px보다 좁으면 담당자 메뉴는 왼쪽 메뉴 버튼으로 엶(폭 sidebar-w)'],
            ['여백', '휴대폰 좌우 20px, 768px 이상은 32px'],
          ]}
        />
      </Section>

      <Section title="적용 화면">
        <UsedIn
          items={[
            { src: 'mhome.webp', alt: '담당자 홈. 검정 상단 바 가운데에 홈, 요청 관리, 장학생 메뉴', caption: '담당자 상단 바와 메뉴' },
            { src: 'scholars.webp', alt: '장학생 목록. 제목 옆 회색 인원 수', caption: '제목과 인원 수' },
            { src: 'm_tasks.webp', alt: '휴대폰 장학생 내 할 일. 상단 바에 메뉴 없음', caption: '장학생 상단 바', phone: true },
          ]}
        />
      </Section>

      <Section title="접근성">
        <A11y
          keyboard="상단 바의 메뉴는 Tab으로 옮겨 Enter로 엽니다. 768px보다 좁으면 메뉴 버튼으로 연 왼쪽 메뉴를 Esc로 닫습니다."
          reader={
            <>
              메뉴는 <Code>nav</Code>에 "담당자 메뉴" 이름을 붙이고, 지금 화면은 <Code>aria-current="page"</Code>로 알립니다. 페이지 제목은 화면마다 하나뿐인{' '}
              <Code>h1</Code>입니다.
            </>
          }
          todo={['화면마다 PageTitle을 하나만 둡니다.', '메뉴 이름과 PageTitle 글자를 똑같이 씁니다.']}
        />
      </Section>

      <Section title="관련 컴포넌트">
        <Related
          items={[
            { to: '/foundations/layout', label: '간격과 레이아웃', text: '본문 폭과 화면 크기 구간' },
            { to: '/patterns/list', label: '목록', text: '제목 아래 필터 줄과 표' },
          ]}
        />
      </Section>
    </DocPage>
  )
}
