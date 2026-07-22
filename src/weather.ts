import type { WeatherData, WeatherPayload } from './types'

const API_URL = import.meta.env.DEV ? '/api/weather' : 'https://v1.apizero.cn/api/weather'

export const WEATHER_LABELS: Record<string, string> = {
  CLEAR_DAY: '晴',
  CLEAR_NIGHT: '晴',
  PARTLY_CLOUDY_DAY: '多云',
  PARTLY_CLOUDY_NIGHT: '多云',
  CLOUDY: '阴',
  LIGHT_HAZE: '轻度雾霾',
  MODERATE_HAZE: '中度雾霾',
  HEAVY_HAZE: '重度雾霾',
  LIGHT_RAIN: '小雨',
  MODERATE_RAIN: '中雨',
  HEAVY_RAIN: '大雨',
  STORM_RAIN: '暴雨',
  FOG: '雾',
  LIGHT_SNOW: '小雪',
  MODERATE_SNOW: '中雪',
  HEAVY_SNOW: '大雪',
  STORM_SNOW: '暴雪',
  DUST: '浮尘',
  SAND: '沙尘',
  WIND: '大风',
}

export async function fetchWeather(
  query: { city?: string; location?: string },
  signal?: AbortSignal,
): Promise<WeatherData> {
  const params = new URLSearchParams({
    type: 'weather',
    alert: 'true',
    days: '7',
    hours: '24',
    ...query,
  })
  const response = await fetch(`${API_URL}?${params}`, { signal })
  if (!response.ok) throw new Error(`天气服务暂时不可用（HTTP ${response.status}）`)
  const payload = (await response.json()) as WeatherPayload
  if (payload.code !== 0 || !payload.data) {
    throw new Error(payload.msg || '没有找到这个城市，请检查名称后重试')
  }
  return payload.data
}

export function weatherLabel(code: string) {
  return WEATHER_LABELS[code] ?? code
}

export function formatHour(datetime?: string) {
  if (!datetime) return ''
  return new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', hour12: false }).format(new Date(datetime))
}

export function formatDay(date?: string, index = 0) {
  if (index === 0) return '今天'
  if (index === 1) return '明天'
  if (!date) return ''
  return new Intl.DateTimeFormat('zh-CN', { weekday: 'short' }).format(new Date(date))
}

export function getRainProbability(data: WeatherData, index: number) {
  return Number(data.hourly.precipitation[index]?.probability ?? 0)
}

export function getLifeIndex(data: WeatherData) {
  const labels: Record<string, string> = {
    dressing: '穿衣',
    comfort: '舒适度',
    ultraviolet: '紫外线',
    carWashing: '洗车',
    coldRisk: '感冒风险',
  }
  return Object.entries(labels)
    .map(([key, label]) => ({ label, value: data.daily.life_index?.[key]?.[0]?.desc }))
    .filter((item) => item.value)
}
