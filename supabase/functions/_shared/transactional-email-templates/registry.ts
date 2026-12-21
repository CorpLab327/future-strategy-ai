import type { ComponentType } from 'npm:react@18.3.1'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome.tsx'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
import { template as enquiryNotification } from './enquiry-notification.tsx'
import { template as enquiryConfirmation } from './enquiry-confirmation.tsx'
import { template as tourBookingConfirmation } from './tour-booking-confirmation.tsx'
import { template as tourBookingNotification } from './tour-booking-notification.tsx'

export const TEMPLATES: Record<string, TemplateEntry> = {
  'enquiry-notification': enquiryNotification,
  'enquiry-confirmation': enquiryConfirmation,
  'tour-booking-confirmation': tourBookingConfirmation,
  'tour-booking-notification': tourBookingNotification,
}
