/** 요금·결제 화면(20·21·37) 공통 데이터 — 기기별 하위 컴포넌트가 공유한다. */
export const PRICING_PLANS = [
  { name: 'Lite', price: 9900, credits: 2000 },
  { name: 'Plus', price: 24900, credits: 5100, popular: true },
  { name: 'Pro', price: 49900, credits: 10500 },
  { name: 'Studio', price: 99900, credits: 22500 },
  { name: 'Max', price: 199000, credits: 46800 },
]
export const CREDIT_PACKS = [
  { name: 'Starter V1', credits: 2020, price: 10450 },
  { name: 'Starter V2', credits: 6200, price: 31350 },
  { name: 'Pro V1', credits: 10500, price: 52250 },
  { name: 'Pro V2', credits: 21500, price: 99000 },
]
export const fmt = (n: number) => n.toLocaleString('ko-KR')
export const secs = (credits: number, rate: number) => Math.floor(credits / rate)
