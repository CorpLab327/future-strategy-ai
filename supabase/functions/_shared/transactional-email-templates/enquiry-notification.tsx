import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Hr, Html, Link, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  email?: string
  phone?: string
  interest?: string
  message?: string
  materials?: { name: string; url: string }[]
}

const Row = ({ label, value }: { label: string; value?: string }) => (
  <Text style={row}>
    <span style={rowLabel}>{label}</span>
    <br />
    {value || 'N/A'}
  </Text>
)

const EnquiryNotification = ({ name, email, phone, interest, message, materials }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New enquiry from {name || 'a visitor'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>CORPORATE LAB · NEW ENQUIRY</Text>
        <Heading style={h1}>New enquiry from {name || 'a visitor'}</Heading>
        <Section style={card}>
          <Row label="Name" value={name} />
          <Row label="Email" value={email} />
          <Row label="Phone" value={phone} />
          <Row label="Interest" value={interest} />
          <Text style={row}>
            <span style={rowLabel}>Message</span>
            <br />
            <span style={{ whiteSpace: 'pre-wrap' }}>{message || 'N/A'}</span>
          </Text>
        </Section>
        {materials && materials.length > 0 ? (
          <Section style={{ marginTop: '16px' }}>
            <Text style={rowLabel}>Submitted materials (links valid 30 days)</Text>
            {materials.map((m, i) => (
              <Text key={i} style={{ margin: '4px 0', fontSize: '14px' }}>
                <Link href={m.url} style={{ color: '#0066FF' }}>{m.name}</Link>
              </Text>
            ))}
          </Section>
        ) : null}
        <Hr style={hr} />
        <Text style={footer}>Reply directly to this email to respond to {name || 'the sender'}.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: EnquiryNotification,
  subject: (d: Record<string, any>) => `New enquiry: ${d.name || 'Unknown'} — ${d.interest || 'General'}`,
  displayName: 'Enquiry notification (owner)',
  to: 'info@corporatelab.io',
  previewData: {
    name: 'Jane Chan',
    email: 'jane@example.com',
    phone: '+852 0000 0000',
    interest: 'ODM',
    message: 'Company: Example Ltd\nTimeline: Q2\n\nWe would like a custom service robot.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Rubik, Arial, sans-serif', color: '#0A1E3C' }
const container = { padding: '28px 24px', maxWidth: '600px' }
const eyebrow = { fontSize: '11px', letterSpacing: '2px', color: '#0066FF', fontWeight: 700, margin: '0 0 8px' }
const h1 = { fontFamily: 'Oswald, Arial, sans-serif', fontSize: '24px', color: '#0A1E3C', margin: '0 0 20px' }
const card = { border: '1px solid #e2e8f0', borderRadius: '10px', padding: '8px 20px' }
const row = { fontSize: '14px', lineHeight: '1.6', color: '#0A1E3C', margin: '12px 0' }
const rowLabel = { fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase' as const, color: '#64748b', fontWeight: 700 }
const hr = { borderColor: '#e2e8f0', margin: '24px 0 12px' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: 0 }
