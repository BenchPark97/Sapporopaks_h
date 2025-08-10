import React, { useMemo, useState } from 'react'

// 🗺️ 삿포로 3박4일 - paks_h 스타일 (Vite + React + Tailwind)

const encode = (s) => encodeURIComponent(s)

const gmaps = {
  place: (q) => `https://www.google.com/maps/search/?api=1&query=${encode(q)}`,
  dir: (origin, destination, waypoints = [], travel = 'transit') => {
    const base = `https://www.google.com/maps/dir/?api=1`
    const wp = waypoints.length ? `&waypoints=${encode(waypoints.join('|'))}` : ''
    return `${base}&origin=${encode(origin)}&destination=${encode(destination)}&travelmode=${travel}${wp}`
  },
}

const originDefault = 'Sapporo Excel Hotel Tokyu'

const EXT = {
  hotel: {
    name: '삿포로 엑셀 호텔 도큐',
    agoda: 'https://www.agoda.com/ko-kr/sapporo-excel-hotel-tokyu/hotel/sapporo-jp.html?cid=1719676',
    map: gmaps.place('Sapporo Excel Hotel Tokyu'),
    img: '/images/hotel.png',
  },
  tours: {
    biei: { name: '흰그림자 투어 (비에이/후라노)', link: 'https://www.whiteshadowtour.co.kr/tour/TourView?code=1683532114' },
    otaru: { name: '라쿠투어 (샤코탄 & 오타루)', link: 'https://smartstore.naver.com/rakutour/products/10149171855' },
  },
  eats: {
    crab: { name: '카니혼케(蟹本家) 삿포로역 본점', site: 'https://www.kani-honke.co.jp/en/location_sapporo.html', map: gmaps.place('Kani Honke Sapporo Station Main Branch'), img: '/images/crab.png' },
    soupcurry: { name: 'Suage+ (스아게) 수프카레', site: 'https://suage.info/', map: gmaps.place('Suage Sapporo'), img: '/images/soupcurry.png' },
    jingisukan: { name: '삿포로 비어 가든 (징키스칸)', site: 'https://sapporo-bier-garten.jp/', map: gmaps.place('Sapporo Beer Garden'), img: '/images/jingisukan.png' },
    k1: { name: '돈부리차야 (Nijo Market)', site: 'https://donburi.jp/en/', map: gmaps.place('Donburi Chaya Nijo Market'), img: '/images/kaisendon.png' },
    k2: { name: '키타노 구르메테이 (Curb Market)', site: 'https://www.kitanogurume.co.jp/en/', map: gmaps.place('Kitanogurume-tei Sapporo'), img: '/images/kaisendon.png' },
    izakaya: { name: '이자카야 炭火居酒屋 炎(えん)', site: 'https://www.hotpepper.jp/strJ000981454/', map: gmaps.place('炭火居酒屋 炎 札幌'), img: '/images/izakaya.png' },
  },
}

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-5">
    <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
    {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
  </div>
)

const Card = ({ children, className = '' }) => (
  <div className={`rounded-3xl border border-slate-200/60 bg-white/85 backdrop-blur p-6 shadow-[0_6px_30px_rgba(0,0,0,.07)] ${className}`}>{children}</div>
)

const Pill = ({ children }) => <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs">{children}</span>

const Node = ({ time, title, link, note }) => (
  <div className="relative pl-6 mb-4">
    <div className="absolute left-[6px] top-[6px] w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_0_6px_rgba(56,189,248,.2)]" />
    <div className="border-l-2 border-sky-200/70 pl-4 -ml-[2px]">
      <div className="flex items-start gap-3">
        {time && <div className="w-16 text-xs text-gray-500 font-medium mt-0.5">{time}</div>}
        <div className="flex-1">
          <div className="font-semibold">{title}</div>
          {note && <div className="text-sm text-gray-600 mt-1">{note}</div>}
          {link && <a href={link} target="_blank" rel="noreferrer" className="text-sky-700 hover:text-sky-900 underline underline-offset-4 mt-1 inline-block">자세히 보기 ↗</a>}
        </div>
      </div>
    </div>
  </div>
)

export default function App() {
  const [origin, setOrigin] = useState(originDefault)

  const dayFlows = useMemo(() => ([
    {
      title: 'DAY 1 · 도착/스스키노/스프카레',
      badge: '도시 산책',
      nodes: [
        { time:'오후', title:`체크인 – ${EXT.hotel.name}`, link: EXT.hotel.agoda },
        { time:'저녁', title:`스프카레 – ${EXT.eats.soupcurry.name}`, link: EXT.eats.soupcurry.site, note:'대기 많음 · 웨이팅 감안' },
        { time:'밤', title:'스스키노 야경 · 라멘요코초', link: gmaps.place('Susukino Ramen Alley') },
      ],
      route: gmaps.dir(origin, 'Suage Sapporo', ['Susukino Ramen Alley']),
    },
    {
      title: 'DAY 2 · 비에이/후라노 (흰그림자)',
      badge: '투어',
      nodes: [
        { time:'종일', title: EXT.tours.biei.name, link: EXT.tours.biei.link, note:'청의 연못 · 패치워크길 · 팜 토미타' },
        { time:'저녁', title:`카이센동 – ${EXT.eats.k1.name}`, link: EXT.eats.k1.site },
      ],
    },
    {
      title: 'DAY 3 · 샤코탄/오타루 (라쿠투어)',
      badge: '투어',
      nodes: [
        { time:'주간', title: EXT.tours.otaru.name, link: EXT.tours.otaru.link, note:'샤코탄 곶 · 오타루 운하' },
        { time:'저녁', title:'이자카야 엔(炎) · 노미호다이', link: EXT.eats.izakaya.site },
      ],
    },
    {
      title: 'DAY 4 · 비어 가든/출국',
      badge: '귀국',
      nodes: [
        { time:'오전', title:'오도리 공원 · 빨간벽돌 청사', link: gmaps.place('Odori Park Sapporo') },
        { time:'점심', title: EXT.eats.jingisukan.name, link: EXT.eats.jingisukan.site },
        { time:'이동', title:'삿포로 → 신치토세 공항' },
      ],
      route: gmaps.dir(origin, 'Sapporo Beer Garden'),
    },
  ]), [origin])

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-10">
        {/* HERO */}
        <section className="rounded-[28px] border border-slate-200/60 bg-white/85 backdrop-blur overflow-hidden shadow-[0_6px_30px_rgba(0,0,0,.07)]">
          <div className="grid md:grid-cols-2 gap-0 items-stretch">
            <div className="p-8 md:p-10">
              <span className="px-2 py-1 rounded-xl bg-sky-50 text-sky-800 border border-sky-100 text-xs font-semibold">Sapporo · 3박4일 · Custom</span>
              <h1 className="text-3xl md:text-5xl font-extrabold mt-3 leading-tight">삿포로 3박4일 일정</h1>
              <p className="mt-3 text-slate-600 text-base md:text-lg">paks_h의 동선과 맛집 추천</p>

              <div className="mt-6 grid sm:grid-cols-[1fr_auto] gap-3">
                <a href={EXT.hotel.agoda} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-sky-600 text-white text-sm font-medium hover:bg-sky-700">숙소 보기 (Agoda)</a>
                <a href={EXT.hotel.map} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white border text-sm font-medium hover:bg-slate-50">호텔 지도</a>
              </div>

              <div className="mt-6">
                <label className="text-xs text-gray-500">출발지(경로 계산용)</label>
                <input value={origin} onChange={(e)=>setOrigin(e.target.value)} placeholder="Sapporo Excel Hotel Tokyu"
                  className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200" />
                <p className="text-[11px] text-gray-500 mt-1">경로 버튼은 Google Maps api=1 링크로 열립니다.</p>
              </div>
            </div>
            <div className="relative p-6 md:p-8">
              <img src={EXT.hotel.img} alt="Hotel illustration" className="w-full h-full object-cover rounded-2xl" />
            </div>
          </div>
        </section>

        {/* 일정 & 동선 */}
        <section className="mt-8">
          <SectionTitle title="일정 & 동선" subtitle="가독성을 위해 이미지는 제외하고 타임라인으로 정리" />
          <div className="grid md:grid-cols-2 gap-6">
            {dayFlows.map((day, idx) => (
              <Card key={idx}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold">{day.title}</h3>
                  <span className="px-2 py-1 rounded-xl bg-sky-50 text-sky-800 border border-sky-100 text-xs font-semibold">{day.badge}</span>
                </div>
                <div>
                  {day.nodes.map((n,i)=> <Node key={i} {...n} />)}
                </div>
                {day.route && <a href={day.route} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sky-700 hover:text-sky-900 underline underline-offset-4">Google 지도 경로 열기 ↗</a>}
              </Card>
            ))}
          </div>
        </section>

        {/* 핵심 맛집 */}
        <section className="mt-10">
          <SectionTitle title="핵심 맛집" subtitle="가게와 연상되는 음식 일러스트로 간결하게" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[EXT.eats.crab, EXT.eats.soupcurry, EXT.eats.jingisukan, EXT.eats.k1, EXT.eats.k2, EXT.eats.izakaya].map((r, i) => (
              <Card key={i}>
                <div className="rounded-2xl overflow-hidden mb-4"><img src={r.img} alt={r.name} className="w-full h-44 object-cover" /></div>
                <h4 className="text-lg font-semibold">{r.name}</h4>
                <div className="mt-3 flex gap-3 flex-wrap">
                  <a href={r.site} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs hover:bg-black">공식 사이트</a>
                  <a href={r.map} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border text-xs hover:bg-slate-50">Google 지도</a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 투어 & 정보 */}
        <section className="mt-10 grid md:grid-cols-2 gap-6">
          <Card>
            <SectionTitle title="투어 · 예약" />
            <ul className="list-disc list-inside text-slate-700 space-y-2 text-sm">
              <li><a className="text-sky-700 hover:text-sky-900 underline underline-offset-4" href={EXT.tours.biei.link} target="_blank" rel="noreferrer">{EXT.tours.biei.name}</a></li>
              <li><a className="text-sky-700 hover:text-sky-900 underline underline-offset-4" href={EXT.tours.otaru.link} target="_blank" rel="noreferrer">{EXT.tours.otaru.name}</a></li>
            </ul>
          </Card>
          <Card>
            <SectionTitle title="팁" />
            <ul className="text-sm text-slate-700 space-y-2">
              <li>JR 쾌속 에어포트: 공항 ↔ 삿포로역 약 37–40분</li>
              <li>스스키노 이동은 지하철 난보쿠/도호/도자이선 환승 활용</li>
              <li>눈·비 예보 시 여유 있는 이동시간 확보</li>
            </ul>
          </Card>
        </section>

        <footer className="text-center text-xs text-gray-400 py-8">© {new Date().getFullYear()} Sapporo Trip · Built for <b>paks_h</b> · <a className="underline underline-offset-4 hover:text-gray-500" href="https://instagram.com/paks_h" target="_blank" rel="noreferrer">인스타그램</a></footer>
      </main>
    </div>
  )
}
