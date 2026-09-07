import { useEffect, useRef, useState } from 'react'

/* ------------------------------------------------------------------
   Content — 한강은 / 건축·플랜트 설계 외주구매 12년차 · 빅데이터전문가
   (수치는 예시 데이터입니다. 실제 실적으로 교체해 사용하세요.)
------------------------------------------------------------------ */

const HEADLINE_STATS = [
  { to: 4200, suffix: '억+', label: '누적 발주·계약 관리 규모' },
  { to: 268, suffix: '억', label: '누적 원가절감액 (본인 주도 건)' },
  { to: 340, suffix: '개사', label: '운영 협력사(벤더) 풀' },
]

const CAPABILITIES = [
  {
    ico: '📐',
    title: '설계용역 외주 발주',
    desc: '건축·플랜트 기본설계부터 상세설계까지 용역 범위(SOW) 정의, 예정가 산정, 입찰·낙찰까지 직접 설계합니다.',
  },
  {
    ico: '💰',
    title: '원가분석 · 예정가 산정',
    desc: 'M/H 기반 설계용역 대가 산출과 기자재 원가 분해(Should-Cost)로 근거 있는 협상 카드를 만듭니다.',
  },
  {
    ico: '📊',
    title: '구매 데이터 분석',
    desc: 'SQL·Python으로 발주 이력을 정제하고 단가 이상치, 벤더 편중, 낙찰률 패턴을 대시보드로 상시 모니터링합니다.',
  },
  {
    ico: '🤝',
    title: '협력사(SRM) 운영',
    desc: '신규 발굴·정기 평가·등급제 운영으로 340개사 벤더 풀을 관리하고 경쟁 입찰 참여율을 끌어올렸습니다.',
  },
  {
    ico: '📄',
    title: '계약 · 리스크 관리',
    desc: '표준계약 조항 정비, 설계변경(Change Order) 협의, 지체상금·클레임 대응까지 법무 리스크를 사전 차단합니다.',
  },
  {
    ico: '🧭',
    title: '사업관리 (PM)',
    desc: '설계 공정률과 발주 마일스톤을 연동 관리하여 후속 시공 발주 지연 없이 전체 사업 일정을 지켜냅니다.',
  },
]

const PROJECTS = [
  {
    tag: 'PLANT',
    title: '해외 석유화학 플랜트 상세설계 외주',
    desc: '다국적 엔지니어링사 5개사 대상 국제 경쟁입찰 설계. 환율·M/H 단가·현지 기준 차이를 통합 비교표로 정규화하여 평가 기준을 표준화했습니다.',
    kpis: [
      { v: '520억', k: '계약 규모' },
      { v: '8.4%', k: '예정가 대비 절감' },
      { v: '5개사', k: '경쟁 참여' },
    ],
  },
  {
    tag: 'BUILDING',
    title: '복합개발 건축 설계용역 통합 발주',
    desc: '건축·구조·기계·전기·조경 6개 공종으로 흩어져 있던 개별 발주를 통합 패키지로 재설계하여 인터페이스 관리 비용과 발주 리드타임을 동시에 줄였습니다.',
    kpis: [
      { v: '640억', k: '통합 발주액' },
      { v: '34%', k: '리드타임 단축' },
      { v: '6공종', k: '통합 범위' },
    ],
  },
  {
    tag: 'DATA',
    title: '구매 실적 분석 대시보드 구축',
    desc: 'ERP·입찰시스템에 흩어진 9년치 발주 데이터를 정규화하고 Python·Power BI로 단가 추이와 벤더 집중도를 시각화. 담당자 수작업 보고를 자동화했습니다.',
    kpis: [
      { v: '9년치', k: '통합 데이터' },
      { v: '72시간', k: '월간 업무 절감' },
      { v: '21종', k: '자동화 리포트' },
    ],
  },
  {
    tag: 'PROCESS',
    title: '협력사 평가체계(SRM) 전면 개편',
    desc: '정성 평가 중심이던 벤더 평가를 납기·품질·설계변경 발생률 기반 정량 지표로 전환하고 등급별 입찰 참여 규칙을 신설했습니다.',
    kpis: [
      { v: '340개사', k: '평가 대상' },
      { v: '41%', k: '클레임 비용 감소' },
      { v: '2.9→4.8', k: '건당 입찰 참여사' },
    ],
  },
]

const PROCESS_METRICS = [
  { ico: '📁', num: '1,240건', lbl: '누적 발주 건수' },
  { ico: '⏱️', num: '18일', lbl: '평균 발주 리드타임' },
  { ico: '🎯', num: '99.2%', lbl: '납기 준수율' },
  { ico: '🔁', num: '4.8개사', lbl: '건당 평균 입찰 참여' },
]

const PROCESS_STEPS = [
  {
    no: '01',
    title: '수요 정의 · 시장조사',
    desc: '설계 범위(SOW)를 발주 가능한 단위로 분해하고, 과거 발주 데이터로 적정 단가 밴드를 먼저 확정합니다.',
  },
  {
    no: '02',
    title: '예정가 산정 · 입찰',
    desc: 'M/H 기반 대가 산출과 Should-Cost 분석으로 예정가를 세운 뒤, 등급제 벤더 풀에서 경쟁 입찰을 집행합니다.',
  },
  {
    no: '03',
    title: '평가 · 협상 · 계약',
    desc: '기술·가격 이원 평가로 후보를 좁히고, 원가 근거를 제시하는 협상으로 조건을 확정해 계약을 체결합니다.',
  },
  {
    no: '04',
    title: '이행관리 · 데이터 환류',
    desc: '공정률·설계변경·클레임을 추적하고, 종료 실적을 다시 단가 DB에 적재해 다음 발주의 기준값으로 씁니다.',
  },
]

const CAREER = [
  {
    period: '2021.03 — 현재',
    role: '사업관리팀 / 외주구매 파트리더',
    org: '대형 건축·플랜트 엔지니어링사',
    items: [
      '연간 <b>380억 규모</b> 설계용역·기자재 발주 총괄 및 파트원 4명 관리',
      '구매 데이터 대시보드 구축 주도 — 월 <b>72시간</b> 수작업 리포팅 자동화',
      '협력사 평가체계(SRM) 개편으로 설계변경 클레임 비용 <b>41% 감소</b>',
    ],
  },
  {
    period: '2017.01 — 2021.02',
    role: '구매팀 / 선임 (설계용역 발주 담당)',
    org: '대형 건축·플랜트 엔지니어링사',
    items: [
      '해외 플랜트 상세설계 국제 경쟁입찰 집행 — 예정가 대비 <b>8.4% 절감</b>',
      '공종별 개별 발주를 통합 패키지로 재설계, 발주 리드타임 <b>34% 단축</b>',
      '표준 설계용역 계약서 및 대가 산정 기준 사내 가이드 제정',
    ],
  },
  {
    period: '2014.02 — 2016.12',
    role: '구매팀 / 담당 (기자재 구매)',
    org: '건설·플랜트 시공 계열사',
    items: [
      '건축 마감·설비 기자재 연간 단가계약 운영 및 신규 협력사 <b>60개사</b> 발굴',
      '자재 수급 지연 리스크 관리로 3개 현장 무중단 공기 준수',
    ],
  },
]

const SKILL_TAGS = [
  {
    head: '구매 · 계약',
    en: 'PROCUREMENT',
    tags: [
      '설계용역 발주',
      '국제 경쟁입찰',
      '예정가 산정',
      'Should-Cost 분석',
      '계약 협상',
      '설계변경(C/O) 관리',
      '클레임 대응',
      'SRM · 벤더 평가',
    ],
  },
  {
    head: '데이터 · 시스템',
    en: 'DATA & TOOLS',
    tags: [
      'SQL',
      'Python (pandas)',
      'Power BI',
      'Tableau',
      'SAP MM',
      'Excel VBA',
      '통계 분석',
      '수요 예측',
    ],
  },
]

/* 자기채점 막대 대신, 평가자가 실제로 확인하려는 "무엇을 직접 돌려봤는가". */
const EXPERIENCE = [
  {
    k: '계약 유형',
    v: [
      { t: '총액확정(LSTK)', on: true },
      { t: '단가계약', on: true },
      { t: '실비정산+Fee', on: true },
      { t: '개산계약', on: false },
    ],
  },
  {
    k: '발주 대상',
    v: [
      { t: '국내 설계용역', on: true },
      { t: '해외 설계용역', on: true },
      { t: '건축 기자재', on: true },
      { t: '플랜트 기자재', on: true },
    ],
  },
  {
    k: '입찰 방식',
    v: [
      { t: '공개경쟁', on: true },
      { t: '지명경쟁', on: true },
      { t: '국제입찰', on: true },
      { t: '수의계약', on: true },
    ],
  },
  { k: '단독 전결', note: '건당 <b>15억</b> 이내 · 초과 건 경영진 품의 및 계약심의 주관' },
  { k: '관장 범위', note: '파트원 <b>4명</b> · 협력사 <b>340개사</b> · 설계/공무/법무 부서 간 조율' },
]

const CERTS = [
  { ico: '📈', title: '빅데이터분석기사', sub: '한국데이터산업진흥원 · 2023' },
  { ico: '🗂️', title: 'PMP', sub: 'Project Management Institute · 2021' },
  { ico: '🏷️', title: 'CPSM', sub: '국제공인 구매전문가 · 2019' },
  { ico: '🏗️', title: '건설안전기사', sub: '한국산업인력공단 · 2015' },
]

/* ------------------------------------------------------------------
   Hooks
------------------------------------------------------------------ */

const REVEAL_FALLBACK_MS = 2200

/* Fires once when the element scrolls into view. If IntersectionObserver is
   missing or never fires (background tab, non-compositing renderer), a timer
   releases it anyway so content is never stuck hidden. */
function useInView(ref, threshold = 0.35) {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    const fire = () => {
      if (done) return
      done = true
      setSeen(true)
    }

    const timer = setTimeout(fire, REVEAL_FALLBACK_MS)
    if (typeof IntersectionObserver === 'undefined') {
      return () => clearTimeout(timer)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect()
          clearTimeout(timer)
          fire()
        }
      },
      { threshold }
    )
    io.observe(el)
    return () => {
      clearTimeout(timer)
      io.disconnect()
    }
  }, [ref, threshold])

  return seen
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (typeof IntersectionObserver === 'undefined') return

    const root = document.documentElement
    root.classList.add('anim')

    const revealAll = () => els.forEach((el) => el.classList.add('in'))
    const timer = setTimeout(revealAll, REVEAL_FALLBACK_MS)

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))

    return () => {
      clearTimeout(timer)
      io.disconnect()
      root.classList.remove('anim')
    }
  }, [])
}

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const start = useInView(ref, 0.4)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!start) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setN(to)
      return
    }
    const dur = 1400
    const t0 = performance.now()
    let raf = 0
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(to * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, to])

  return (
    <div className="num" ref={ref}>
      {n.toLocaleString('ko-KR')}
      <small>{suffix}</small>
    </div>
  )
}

function MatrixRow({ row }) {
  return (
    <div className="mx-row">
      <div className="mx-k">{row.k}</div>
      {row.note ? (
        <div
          className="mx-note"
          dangerouslySetInnerHTML={{ __html: row.note }}
        />
      ) : (
        <div className="mx-v">
          {row.v.map((i) => (
            <span key={i.t} className={i.on ? 'on' : undefined}>
              {i.t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------
   Sections
------------------------------------------------------------------ */

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap">
        <a href="#top" className="brand">
          한강은<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#capability">역량</a>
          <a href="#projects">주요 프로젝트</a>
          <a href="#process">업무 프로세스</a>
          <a href="#career">경력</a>
          <a href="#skills">스킬</a>
        </div>
        <a href="#contact" className="nav-cta">
          연락하기
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <span className="badge">
          <i aria-hidden="true" />
          구매 12년 × 데이터 분석 — 단가 DB를 직접 만드는 구매담당자
        </span>

        <div className="hero-id">
          한강은 <em>· 건축·플랜트 외주구매 / 사업관리 12년차</em>
        </div>

        <h1>
          건축·플랜트 설계용역 <span className="mark">4,200억</span>,
          <br />
          예정가를 데이터로 세워 268억을 줄였습니다
        </h1>

        <p className="hero-sub">
          감(感)이 아니라 <b>원가 데이터</b>로 예정가를 세우고, 근거로 협상합니다.
          <br />
          종료된 발주 실적은 다시 <b>다음 발주의 기준값</b>이 됩니다.
        </p>

        <div className="statrow">
          {HEADLINE_STATS.map((s) => (
            <div key={s.label}>
              <CountUp to={s.to} suffix={s.suffix} />
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>

        <p className="basis">
          절감액은 예정가 대비 실계약가 기준 · 발주 규모는 계약 체결액 누계 기준
        </p>

        <div className="hero-actions">
          <a className="btn btn--primary" href="#projects">
            주요 성과 보기
          </a>
          <a className="btn btn--ghost" href="#career">
            경력 보기
          </a>
        </div>
      </div>
    </header>
  )
}

function Capability() {
  return (
    <section className="band" id="capability">
      <div className="wrap">
        <span className="eyebrow reveal">CAPABILITY</span>
        <h2 className="sec-title reveal">무엇을 할 수 있는가</h2>
        <p className="sec-sub reveal">
          발주 요청서를 받아 처리하는 담당자가 아니라,
          <br />
          <b>범위·원가·리스크</b>를 직접 설계하는 구매담당자입니다.
        </p>

        <div className="grid grid--3">
          {CAPABILITIES.map((c) => (
            <div className="card reveal" key={c.title}>
              <span className="ico" aria-hidden="true">{c.ico}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="band" id="projects">
      <div className="wrap">
        <span className="eyebrow reveal">KEY PROJECTS</span>
        <h2 className="sec-title reveal">이렇게 성과를 냈습니다</h2>
        <p className="sec-sub reveal">
          규모가 큰 건이 아니라, <b>구조를 바꾼 건</b>들을 골랐습니다.
        </p>

        <div className="grid grid--2">
          {PROJECTS.map((p) => (
            <div className="card proj reveal" key={p.title}>
              <span className="proj-tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p className="desc">{p.desc}</p>
              <div className="proj-kpi">
                {p.kpis.map((k) => (
                  <div key={k.k}>
                    <div className="v">{k.v}</div>
                    <div className="k">{k.k}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="band" id="process">
      <div className="wrap">
        <span className="eyebrow reveal">WORKFLOW</span>
        <h2 className="sec-title reveal">구매는 이렇게 진행합니다</h2>
        <p className="sec-sub reveal">
          모든 발주는 같은 파이프라인을 지나고, 종료된 실적은 다시 데이터로
          쌓입니다.
        </p>

        <div className="terminal reveal">
          <div className="terminal-bar">
            <i className="r" aria-hidden="true" />
            <i className="y" aria-hidden="true" />
            <i className="g" aria-hidden="true" />
            <span>procurement-pipeline — 2026 Q3</span>
          </div>
          <div className="terminal-body">
            <div>
              <span className="p">$</span> run bid --package "복합개발 설계용역
              6공종"
            </div>
            <div className="arrow">→ 과거 발주 이력 1,240건 조회 · 단가 밴드 산출</div>
            <div className="arrow">→ 예정가 산정 완료 (M/H 기반 · Should-Cost 교차검증)</div>
            <div className="arrow">→ 벤더 풀 340개사 중 적격 12개사 초청</div>
            <div className="arrow">→ 기술·가격 이원 평가 완료 · 협상 2R 진행</div>
            <div className="ok">→ 계약 체결 완료 ✓ 예정가 대비 8.4% 절감</div>
            <div>
              결과 적재: unit_price_db ← 실적 반영 완료 <span className="cursor" />
            </div>
          </div>
        </div>

        <div className="grid grid--4">
          {PROCESS_METRICS.map((m) => (
            <div className="card card--metric reveal" key={m.lbl}>
              <span className="ico" aria-hidden="true">{m.ico}</span>
              <div className="num">{m.num}</div>
              <div className="lbl">{m.lbl}</div>
            </div>
          ))}
        </div>

        <div className="grid grid--4">
          {PROCESS_STEPS.map((s) => (
            <div className="card card--step reveal" key={s.no}>
              <div className="no">{s.no}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Career() {
  return (
    <section className="band band--alt" id="career">
      <div className="wrap">
        <span className="eyebrow reveal">CAREER</span>
        <h2 className="sec-title reveal">경력 요약</h2>
        <p className="sec-sub reveal">
          기자재 구매에서 시작해 설계용역 발주, 그리고 <b>구매 데이터 체계</b>
          까지 확장해 왔습니다.
        </p>

        <div className="timeline">
          {CAREER.map((c) => (
            <div className="tl-item reveal" key={c.period}>
              <div className="tl-period">{c.period}</div>
              <div className="tl-role">{c.role}</div>
              <div className="tl-org">{c.org}</div>
              <ul className="tl-list">
                {c.items.map((it, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: it }} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <span className="eyebrow reveal">SKILLS & CREDENTIALS</span>
        <h2 className="sec-title reveal">구매 전문성 × 데이터 역량</h2>
        <p className="sec-sub reveal">
          구매를 아는 사람은 많고, 데이터를 다루는 사람도 많습니다.
          <br />
          <b>두 개를 한 사람이 하면</b> 협상 테이블의 근거가 달라집니다.
        </p>

        <div className="grid grid--2">
          <div className="card reveal">
            {SKILL_TAGS.map((b) => (
              <div className="skill-block" key={b.head}>
                <div className="skill-head">
                  <h4>{b.head}</h4>
                  <span>{b.en}</span>
                </div>
                <div className="tags">
                  {b.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card reveal">
            <div className="skill-head">
              <h4>직접 수행한 계약 · 권한 범위</h4>
              <span>EXPERIENCE</span>
            </div>
            <div className="matrix">
              {EXPERIENCE.map((row) => (
                <MatrixRow key={row.k} row={row} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid--4">
          {CERTS.map((c) => (
            <div className="card card--metric reveal" key={c.title}>
              <span className="ico" aria-hidden="true">{c.ico}</span>
              <div className="num" style={{ fontSize: 17 }}>
                {c.title}
              </div>
              <div className="lbl">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <h2 className="reveal">
          좋은 구매는
          <br />
          <span className="gold">계약서를 쓰기 전에</span> 끝나 있습니다
        </h2>
        <p className="reveal">
          범위 정의와 원가 근거가 끝난 발주는 협상이 짧습니다.
          <br />
          그 앞단을 설계하는 일을 12년 해왔습니다.
        </p>

        <div className="contact-row reveal">
          <a className="btn btn--light" href="mailto:hangang.eun@example.com">
            hangang.eun@example.com
          </a>
          <a className="btn btn--dark" href="tel:+821012345678">
            010-1234-5678
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Capability />
        <Projects />
        <Process />
        <Career />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          © 2026 한강은 · 사업관리 / 외주구매 포트폴리오
        </div>
      </footer>
    </>
  )
}
