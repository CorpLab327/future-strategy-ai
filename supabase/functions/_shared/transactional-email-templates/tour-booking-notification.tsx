import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'
import { formatTourDate, TOUR_ADDRESS_EN, TOUR_ADDRESS_ZH } from './tour-booking-confirmation.tsx'

interface Props {
  name?: string
  email?: string
  company?: string
  phone?: string
  date?: string
  time?: string
  visitors?: number
  notes?: string
}

const TourBookingNotification = ({ name, email, company, phone, date, time, visitors, notes }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New R&D Center tour booking from {name || 'a visitor'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>CORPORATE LAB · SHENZHEN R&amp;D CENTER</Text>
        <Heading style={h1}>New tour booking</Heading>
        <Section style={callout}>
          <Text style={row}><strong>Date: </strong>{formatTourDate(date)}</Text>
          <Text style={row}><strong>Time: </strong>{time ?? ''} (China time)</Text>
          <Text style={row}><strong>Visitors: </strong>{visitors ?? ''}</Text>
          <Text style={row}><strong>Address: </strong>{TOUR_ADDRESS_EN}</Text>
          <Text style={{ ...row, margin: 0 }}><strong>地址：</strong>{TOUR_ADDRESS_ZH}</Text>
        </Section>
        <Text style={row}><strong>Name: </strong>{name || '—'}</Text>
        <Text style={row}><strong>Email: </strong>{email || '—'}</Text>
        <Text style={row}><strong>Company: </strong>{company || '—'}</Text>
        <Text style={row}><strong>Phone: </strong>{phone || '—'}</Text>
        {notes ? <Text style={{ ...row, whiteSpace: 'pre-wrap' as const }}><strong>Notes: </strong>{notes}</Text> : null}
        <Hr style={hr} />
        <Text style={footer}>Reply to this email to reach the visitor.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: TourBookingNotification,
  subject: (data: Record<string, any>) => `New R&D Center tour booking — ${data?.date ?? ''} ${data?.time ?? ''}`.trim(),
  displayName: 'Tour booking notification (owner)',
  to: 'info@corporatelab.io',
  previewData: { name: 'Jane Chan', email: 'jane@example.com', company: 'Example Ltd', phone: '+852 5555 0100', date: '2027-01-12', time: '14:00', visitors: 2, notes: 'Interested in joint modules.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Rubik, Arial, sans-serif', color: '#0A1E3C' }
const container = { padding: '28px 24px', maxWidth: '600px' }
const eyebrow = { fontSize: '11px', letterSpacing: '2px', color: '#0066FF', fontWeight: 700, margin: '0 0 8px' }
const h1 = { fontFamily: 'Oswald, Arial, sans-serif', fontSize: '24px', color: '#0A1E3C', margin: '0 0 20px' }
const row = { fontSize: '14px', lineHeight: '1.6', color: '#0A1E3C', margin: '0 0 6px' }
const callout = { backgroundColor: '#eff6ff', borderLeft: '3px solid #0066FF', padding: '14px 18px', margin: '0 0 20px' }
const hr = { borderColor: '#e2e8f0', margin: '28px 0 12px' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: 0 }
