import * as React from 'npm:react@18.3.1'
import { Body, Button, Container, Head, Heading, Hr, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  interest?: string
}

const EnquiryConfirmation = ({ name, interest }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>We've received your enquiry — Corporate Lab</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>CORPORATE LAB · AI ROBOT OEM &amp; ODM</Text>
        <Heading style={h1}>We've received your enquiry</Heading>
        <Text style={text}>{name ? `Dear ${name},` : 'Hello,'}</Text>
        <Text style={text}>
          Thank you for your interest in {interest ? <strong>{interest}</strong> : 'our services'}. Your enquiry has reached our team.
        </Text>
        <Section style={callout}>
          <Text style={{ ...text, margin: '0 0 4px', fontWeight: 700 }}>What happens next</Text>
          <Text style={{ ...text, margin: 0 }}>
            Our sales manager will review your case and reply personally to arrange an online meeting with you.
          </Text>
        </Section>
        <Button href="https://www.corporatelab.io" style={button}>Visit corporatelab.io</Button>
        <Hr style={hr} />
        <Text style={footer}>Corporate Lab · info@corporatelab.io</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: EnquiryConfirmation,
  subject: "We've received your enquiry — Corporate Lab",
  displayName: 'Enquiry confirmation (auto-reply)',
  previewData: { name: 'Jane', interest: 'ODM' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Rubik, Arial, sans-serif', color: '#0A1E3C' }
const container = { padding: '28px 24px', maxWidth: '600px' }
const eyebrow = { fontSize: '11px', letterSpacing: '2px', color: '#0066FF', fontWeight: 700, margin: '0 0 8px' }
const h1 = { fontFamily: 'Oswald, Arial, sans-serif', fontSize: '24px', color: '#0A1E3C', margin: '0 0 20px' }
const text = { fontSize: '14px', lineHeight: '1.7', color: '#334155', margin: '0 0 14px' }
const callout = { backgroundColor: '#eff6ff', borderLeft: '3px solid #0066FF', padding: '14px 18px', margin: '20px 0 24px' }
const button = { backgroundColor: '#0066FF', color: '#ffffff', padding: '12px 28px', borderRadius: '6px', fontSize: '13px', fontWeight: 700, textDecoration: 'none' }
const hr = { borderColor: '#e2e8f0', margin: '28px 0 12px' }
const footer = { fontSize: '12px', color: '#94a3b8', margin: 0 }
