export const SHOP = {
  name: 'Adharsh Jewellers & Works',
  shortName: 'Adharsh Jewellers',
  monogram: 'AJP',
  proprietor: 'Pradip Togtiwar',
  addressLines: [
    'Veer Baburao Chowk, Bazarwadi',
    'Allapalli, Dist. Gadchiroli',
    'Maharashtra',
  ],
  phone: '9014713101',
  phoneHref: 'tel:+919014713101',
  whatsapp: '919014713101',
  hours: 'Monday to Saturday, 10:00 AM - 8:00 PM',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`
}

export const AVAILABILITY_LABELS: Record<string, string> = {
  available: 'In store',
  made_to_order: 'Made to order',
  sold: 'Sold',
}

export const ENQUIRY_STATUSES = [
  'new',
  'contacted',
  'visit_scheduled',
  'completed',
  'closed',
] as const

export const ENQUIRY_STATUS_LABELS: Record<string, string> = {
  new: 'New',
  contacted: 'Contacted',
  visit_scheduled: 'Visit scheduled',
  completed: 'Completed',
  closed: 'Closed',
}

export function formatPrice(value: number | null) {
  if (value === null || value === undefined) return 'Price on request'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}
