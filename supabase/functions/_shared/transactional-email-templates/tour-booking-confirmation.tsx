import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  date?: string
  time?: string
  visitors?: number
  language?: string
}

const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const WEEKDAYS_ZH = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const TOUR_ADDRESS_EN = '15/F, Building 9, Huaqiang Technology Ecological Park, Guangming District, Shenzhen, China'
export const TOUR_ADDRESS_ZH = '深圳市光明區華強科技生態園9棟15樓'

export const formatTourDate = (date?: string, zh = false) => {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return date ?? ''
  const d = new Date(`${date}T00:00:00Z`)
  return zh
    ? `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${WEEKDAYS_ZH[d.getUTCDay()]}）`
    : `${WEEKDAYS_EN[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

const TourBookingConfirmation = ({ name, date, time, visitors, language }: Props) => {
  const zh = language === 'zh'
  return (
    <Html lang={zh ? 'zh-Hant' : 'en'} dir="ltr">
      <Head />
      <Preview>{zh ? '已收到你的深圳研發中心參觀預約' : 'Your Shenzhen R&D Center tour booking'}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Text style={eyebrow}>CORPORATE LAB · SHENZHEN R&amp;D CENTER</Text>
          <Heading style={h1}>{zh ? '已收到你的參觀預約' : 'Your tour booking is received'}</Heading>
          <Text style={text}>{zh ? (name ? `${name} 你好：` : '你好：') : (name ? `Dear ${name},` : 'Hello,')}</Text>
          <Text style={text}>
            {zh ? '感謝你預約參觀我們的深圳研發中心，以下是你的預約資料：' : 'Thank you for booking a tour of our Shenzhen R&D Center. Here are your booking details:'}
          </Text>
          <Section style={callout}>
            <Text style={row}><strong>{zh ? '日期：' : 'Date: '}</strong>{formatTourDate(date, zh)}</Text>
            <Text style={row}><strong>{zh ? '時間：' : 'Time: '}</strong>{time ?? ''}{zh ? '（中國時間）' : ' (China time)'}</Text>
            {visitors ? <Text style={row}><strong>{zh ? '人數：' : 'Visitors: '}</strong>{visitors}</Text> : null}
            <Text style={row}><strong>Address: </strong>{TOUR_ADDRESS_EN}</Text>
            <Text style={{ ...row, margin: 0 }}><strong>地址：</strong>{TOUR_ADDRESS_ZH}</Text>
          </Section>
          <Text style={text}>
            {zh
              ? '我們的團隊會另行回覆到訪安排。如需更改或取消，請直接回覆 info@corporatelab.io。'
              : 'Our team will reply separately with arrival details. To change or cancel your visit, please email info@corporatelab.io.'}
          </Text>
          <Hr style={hr} />
          <Text style={footer}>Corporate Lab · info@corporatelab.io</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: TourBookingConfirmation,
  subject: (data: Record<string, any>) => data?.language === 'zh'
    ? '已收到你的深圳研發中心參觀預約 — Corporate Lab'
    : 'Your Shenzhen R&D Center tour booking — Corporate Lab',
  displayName: 'Tour booking confirmation (visitor)',
  previewData: { name: 'Jane', date: '2027-01-12', time: '14:00', visitors: 2, language: 'en' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Rubik, Arial, sans-serif', color: '#0A1E3C' }
const container = { padding: '28px 24px', maxWidth: '600px' }
const eyebrow = { fontSize: '11px', letterSpacing: '2px', color: '#0066FF', fontWeight: 700, margin: '0 0 8px' }
const h1 = { fontFamily: 'Oswald, Arial, sans-serif', fontSize: '24px', color: '#0A1E3C', margin: '0 0 20px' }
const text = { fontSize: '14px', lineHeight: '1.7', color: '#334155', margin: '0 0 14px' }
const row = { fontSize: '14px', lineHeight: '1.6', color: '#0A1E3C', margin: '0 0 6px' }
const callout = { backgroundColor: '#eff6ff', borderLeft: '3px solid #0066FF', padding: '14px 18px', margin: '20px 0 24px' }
const hr = { borderColor: '#e2e8f0', margin: '28px 0 12px' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: 0 }
