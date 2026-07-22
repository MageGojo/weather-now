import { FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import type { IconProps } from '@phosphor-icons/react'
import {
  ArrowRight,
  Cloud,
  CloudFog,
  CloudRain,
  CloudSnow,
  CloudSun,
  Compass,
  Copy,
  Crosshair,
  Drop,
  GithubLogo,
  Leaf,
  Lightning,
  MapPin,
  Moon,
  ShareNetwork,
  Sun,
  ThermometerSimple,
  Warning,
  Wind,
  X,
} from '@phosphor-icons/react'
import type { WeatherData } from './types'
import {
  fetchWeather,
  formatDay,
  formatHour,
  getLifeIndex,
  getRainProbability,
  weatherLabel,
} from './weather'

const QUICK_CITIES = ['北京', '上海', '广州', '深圳', '成都', '杭州']

type WeatherIcon = ComponentType<IconProps>

function iconFor(code: string): WeatherIcon {
  if (code.includes('RAIN')) return code === 'STORM_RAIN' ? Lightning : CloudRain
  if (code.includes('SNOW')) return CloudSnow
  if (code.includes('HAZE') || code === 'FOG') return CloudFog
  if (code.includes('CLOUDY')) return code === 'CLOUDY' ? Cloud : CloudSun
  if (code === 'CLEAR_NIGHT') return Moon
  if (code === 'CLEAR_DAY') return Sun
  return Wind
}

function WeatherGlyph({ code, size = 36 }: { code: string; size?: number }) {
  const Icon = iconFor(code)
  return <Icon size={size} weight="duotone" aria-hidden="true" />
}

function LoadingWeather() {
  return (
    <div className="weather-panel weather-panel-loading" aria-label="正在查询天气">
      <div className="skeleton skeleton-small" />
      <div className="skeleton skeleton-temp" />
      <div className="skeleton skeleton-wide" />
      <div className="skeleton-grid">
        <div className="skeleton" />
        <div className="skeleton" />
        <div className="skeleton" />
      </div>
    </div>
  )
}

function CurrentWeather({ data }: { data: WeatherData }) {
  const { summary } = data
  const city = data.location.city || summary.city || '当前位置'
  return (
    <article className="weather-panel" aria-live="polite">
      <div className="weather-panel-topline">
        <span><MapPin size={18} weight="fill" />{city}</span>
        <span>{data.server_time.slice(11, 16)} 更新</span>
      </div>
      <div className="current-weather">
        <div>
          <div className="temperature">{Math.round(summary.temperature)}<sup>°</sup></div>
          <p>{summary.skycon}，体感 {Math.round(summary.apparent_temperature)}°</p>
        </div>
        <div className="weather-mark" title={summary.skycon}>
          <WeatherGlyph code={summary.skycon_code} size={78} />
        </div>
      </div>
      <p className="forecast-keypoint">{data.forecast_keypoint}</p>
      <div className="metric-row">
        <div><Drop size={20} /><span>湿度</span><strong>{summary.humidity_percent}%</strong></div>
        <div><Wind size={20} /><span>风力</span><strong>{summary.wind.level} 级</strong></div>
        <div><Leaf size={20} /><span>空气</span><strong>{summary.air_quality.level}</strong></div>
      </div>
    </article>
  )
}

function HourlyForecast({ data }: { data: WeatherData }) {
  return (
    <section className="section-block" id="hourly">
      <div className="section-heading">
        <h2>接下来 24 小时</h2>
        <p>{data.hourly.description || data.minutely?.description}</p>
      </div>
      <div className="hourly-scroll" tabIndex={0} aria-label="未来24小时天气预报，可横向滚动">
        {data.hourly.temperature.slice(0, 24).map((point, index) => {
          const code = String(data.hourly.skycon[index]?.value ?? '')
          const rain = getRainProbability(data, index)
          return (
            <article className="hour-item" key={point.datetime ?? index}>
              <time>{index === 0 ? '现在' : formatHour(point.datetime)}</time>
              <WeatherGlyph code={code} size={30} />
              <strong>{Math.round(Number(point.value))}°</strong>
              <span className={rain > 0 ? 'rain-active' : ''}>{rain}%</span>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function DailyForecast({ data }: { data: WeatherData }) {
  return (
    <section className="section-block daily-section" id="daily">
      <div className="section-heading">
        <h2>未来 7 天</h2>
        <p>高低温、天气现象与日出日落，一眼看清。</p>
      </div>
      <div className="daily-list">
        {data.daily.temperature.slice(0, 7).map((temp, index) => {
          const code = String(data.daily.skycon[index]?.value ?? '')
          const astro = data.daily.astro[index]
          return (
            <article className="day-row" key={temp.date}>
              <time>{formatDay(temp.date, index)}</time>
              <span className="day-weather"><WeatherGlyph code={code} size={28} />{weatherLabel(code)}</span>
              <span className="sun-time">{astro ? `${astro.sunrise.time} 日出` : ''}</span>
              <strong>{Math.round(temp.min)}° <b>{Math.round(temp.max)}°</b></strong>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function DetailGrid({ data }: { data: WeatherData }) {
  const details = [
    { icon: ThermometerSimple, label: '体感温度', value: `${Math.round(data.summary.apparent_temperature)}°` },
    { icon: Drop, label: '相对湿度', value: `${data.summary.humidity_percent}%` },
    { icon: Wind, label: data.summary.wind.direction_text, value: `${data.summary.wind.speed_ms} m/s` },
    { icon: Compass, label: '能见度', value: `${data.summary.visibility_km} km` },
    { icon: Leaf, label: `PM2.5 ${data.summary.air_quality.pm25}`, value: `AQI ${data.summary.air_quality.aqi}` },
  ]
  return (
    <section className="section-block detail-section" id="details">
      <div className="section-heading">
        <h2>今天的体感细节</h2>
        <p>为通勤、运动和出门安排准备的实用指标。</p>
      </div>
      <div className="detail-grid">
        {details.map(({ icon: Icon, label, value }) => (
          <article key={label}>
            <Icon size={26} weight="duotone" />
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      <div className="life-index">
        {getLifeIndex(data).map((item) => (
          <span key={item.label}><b>{item.label}</b>{item.value}</span>
        ))}
      </div>
    </section>
  )
}

function AlertPanel({ data, onClose }: { data: WeatherData; onClose: () => void }) {
  if (!data.alerts?.length) return null
  const alert = data.alerts[0]
  return (
    <aside className="alert-panel" aria-label="气象预警">
      <Warning size={26} weight="fill" />
      <div>
        <strong>{alert.title}</strong>
        <p>{alert.description}</p>
        <small>{alert.source}，发布于 {alert.pub_time}</small>
      </div>
      <button type="button" onClick={onClose} aria-label="关闭预警"><X size={19} /></button>
    </aside>
  )
}

function App() {
  const initialCity = new URLSearchParams(window.location.search).get('city')?.trim() || '北京'
  const [query, setQuery] = useState(initialCity)
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [alertVisible, setAlertVisible] = useState(true)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('qingyu-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('qingyu-theme', theme)
  }, [theme])

  async function loadWeather(target: { city?: string; location?: string }, updateUrl = true) {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setLoading(true)
    setError('')
    setAlertVisible(true)
    try {
      const result = await fetchWeather(target, controller.signal)
      setData(result)
      if (updateUrl && target.city) {
        const url = new URL(window.location.href)
        url.searchParams.set('city', target.city)
        window.history.replaceState({}, '', url)
      }
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === 'AbortError') return
      setError(reason instanceof Error ? reason.message : '查询失败，请稍后重试')
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  useEffect(() => {
    void loadWeather({ city: initialCity }, false)
    return () => abortRef.current?.abort()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const city = query.trim()
    if (!city) {
      setError('请输入城市或地区名称')
      return
    }
    void loadWeather({ city })
  }

  function chooseCity(city: string) {
    setQuery(city)
    void loadWeather({ city })
  }

  function locate() {
    if (!navigator.geolocation) {
      setError('当前浏览器不支持定位，请直接输入城市名称')
      return
    }
    setLoading(true)
    setError('')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const location = `${coords.longitude.toFixed(5)},${coords.latitude.toFixed(5)}`
        void loadWeather({ location }, false)
      },
      () => {
        setLoading(false)
        setError('无法获取位置，请检查浏览器定位权限')
      },
      { enableHighAccuracy: false, timeout: 10000 },
    )
  }

  const pageTitle = useMemo(() => {
    const city = data?.location.city || data?.summary.city
    return city ? `${city}天气预报` : '天气预报查询'
  }, [data])

  useEffect(() => {
    document.title = `${pageTitle} - 实时天气与未来7天趋势 | 晴雨天气`
  }, [pageTitle])

  async function share() {
    const shareData = {
      title: document.title,
      text: data ? `${data.location.city || '当前位置'}现在${data.summary.skycon}，${Math.round(data.summary.temperature)}°。` : '查一下今天的天气',
      url: window.location.href,
    }
    try {
      if (navigator.share) await navigator.share(shareData)
      else {
        await navigator.clipboard.writeText(window.location.href)
        setNotice('链接已复制')
        window.setTimeout(() => setNotice(''), 1800)
      }
    } catch {
      // The native share sheet can be dismissed without action.
    }
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="./" aria-label="晴雨天气首页">
          <span><CloudSun size={24} weight="duotone" /></span>晴雨天气
        </a>
        <nav aria-label="主要导航">
          <a href="#hourly">24 小时</a>
          <a href="#daily">7 天</a>
          <a href="https://apizero.cn/aidocs/weather" target="_blank" rel="noreferrer">天气 API</a>
        </nav>
        <div className="topbar-actions">
          <button className="icon-button" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? '切换深色模式' : '切换浅色模式'}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="icon-button" type="button" onClick={share} aria-label="分享天气"><ShareNetwork size={20} /></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-eyebrow">全国城市天气查询</span>
            <h1>出门之前，<br />先看一眼晴雨。</h1>
            <p>实时天气、24 小时降雨和未来 7 天趋势，输入城市即可查询。</p>
            <form className="search-form" onSubmit={handleSubmit}>
              <label htmlFor="city-search">城市或地区</label>
              <div className="search-box">
                <MapPin size={22} aria-hidden="true" />
                <input id="city-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="例如：杭州、西湖区" autoComplete="off" />
                <button type="submit">查询天气<ArrowRight size={18} weight="bold" /></button>
              </div>
              <div className="search-meta">
                <div className="quick-cities" aria-label="热门城市">
                  {QUICK_CITIES.map((city) => <button type="button" key={city} onClick={() => chooseCity(city)}>{city}</button>)}
                </div>
                <button className="location-button" type="button" onClick={locate}><Crosshair size={18} />定位</button>
              </div>
            </form>
            {error && <div className="inline-error" role="alert"><Warning size={19} />{error}<button type="button" onClick={() => loadWeather({ city: query.trim() || '北京' })}>重试</button></div>}
          </div>
          <div className="hero-weather">
            {loading ? <LoadingWeather /> : data ? <CurrentWeather data={data} /> : <div className="weather-empty"><Cloud size={52} /><strong>还没有天气数据</strong><span>输入城市后开始查询</span></div>}
          </div>
        </section>

        {data && !loading && (
          <>
            {alertVisible && <AlertPanel data={data} onClose={() => setAlertVisible(false)} />}
            <HourlyForecast data={data} />
            <div className="forecast-layout">
              <DailyForecast data={data} />
              <DetailGrid data={data} />
            </div>
          </>
        )}

        <section className="api-cta">
          <div>
            <h2>把天气数据接入你的产品</h2>
            <p>同款天气 API 支持城市名、经纬度、分钟级降雨、15 天预报与气象预警。</p>
          </div>
          <a href="https://apizero.cn/account/keys" target="_blank" rel="noreferrer">免费获取 API Key<ArrowRight size={19} /></a>
        </section>

        <section className="faq-section">
          <h2>关于天气查询</h2>
          <div className="faq-grid">
            <details>
              <summary>天气数据多久更新一次？</summary>
              <p>页面每次查询都会获取最新数据，更新时间显示在当前天气卡片右上角。</p>
            </details>
            <details>
              <summary>可以查询区县天气吗？</summary>
              <p>可以。输入区县名称即可查询，例如“朝阳区”或“西湖区”。重名地区建议加上城市名。</p>
            </details>
            <details>
              <summary>定位信息会被保存吗？</summary>
              <p>不会。浏览器只会将经纬度用于本次天气查询，本站不存储定位信息。</p>
            </details>
            <details>
              <summary>这个天气工具收费吗？</summary>
              <p>免费使用，无需注册。开发者可以前往 APIZero 获取 API Key 和更高调用额度。</p>
            </details>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><CloudSun size={22} weight="duotone" />晴雨天气</div>
        <p>天气数据由 <a href="https://apizero.cn/aidocs/weather" target="_blank" rel="noreferrer">APIZero 彩云天气 API</a> 提供</p>
        <a className="github-link" href="https://github.com/MageGojo/weather-now" target="_blank" rel="noreferrer"><GithubLogo size={20} />开源代码</a>
      </footer>

      {notice && <div className="toast" role="status"><Copy size={18} />{notice}</div>}
    </div>
  )
}

export default App
