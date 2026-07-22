export interface ValuePoint {
  datetime?: string
  date?: string
  value: number | string
  probability?: number
}

export interface TemperatureDay {
  date: string
  max: number
  min: number
  avg: number
}

export interface WeatherPayload {
  code: number
  msg: string
  data?: WeatherData
}

export interface WeatherData {
  type: string
  location: {
    city?: string
    longitude: number
    latitude: number
    timezone: string
  }
  server_time: string
  forecast_keypoint: string
  summary: {
    city?: string
    skycon: string
    skycon_emoji: string
    skycon_code: string
    temperature: number
    apparent_temperature: number
    humidity_percent: number
    cloudrate_percent: number
    visibility_km: number
    wind: {
      speed_ms: number
      direction_text: string
      level: number
      level_text: string
    }
    air_quality: {
      aqi: number
      level: string
      level_color: string
      pm25: number
    }
    alert_count: number
  }
  alerts: Array<{
    title: string
    description: string
    color: string
    level: string
    status: string
    pub_time: string
    source: string
  }>
  minutely?: { description: string }
  hourly: {
    description: string
    temperature: ValuePoint[]
    skycon: ValuePoint[]
    precipitation: ValuePoint[]
  }
  daily: {
    temperature: TemperatureDay[]
    skycon: ValuePoint[]
    astro: Array<{
      date: string
      sunrise: { time: string }
      sunset: { time: string }
    }>
    life_index: Record<string, Array<{ date: string; index: string; desc: string }>>
  }
}
