'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Props = {
  productId?: string
  productName?: string
  productCode?: string
}

const TIME_SLOTS = ['Morning (10 AM - 1 PM)', 'Afternoon (1 PM - 5 PM)', 'Evening (5 PM - 8 PM)']

export function EnquiryForm({ productId, productName, productCode }: Props) {
  const [pending, setPending] = useState(false)
  const [done, setDone] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setPending(true)
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, productId, productName, productCode }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Could not send your enquiry')
      form.reset()
      setDone(true)
      toast.success('Enquiry received. We will call you shortly.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setPending(false)
    }
  }

  if (done) {
    return (
      <div className="border border-accent/60 bg-secondary p-8 text-center">
        <p className="font-serif text-2xl text-primary">Thank you</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Your enquiry has reached the shop. {SHOP_REPLY}
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {productName && (
        <p className="border-l-2 border-accent bg-secondary px-4 py-3 text-sm text-muted-foreground">
          Enquiring about <span className="text-primary">{productName}</span>
          {productCode ? ` (${productCode})` : ''}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="fullName">Your name</Label>
          <Input id="fullName" name="fullName" required maxLength={80} autoComplete="name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            maxLength={20}
            autoComplete="tel"
            placeholder="10-digit mobile"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">
          Email <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Input id="email" name="email" type="email" maxLength={120} autoComplete="email" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="preferredDate">Preferred visit date</Label>
          <Input id="preferredDate" name="preferredDate" type="date" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="preferredTime">Preferred time</Label>
          <select
            id="preferredTime"
            name="preferredTime"
            defaultValue=""
            className="h-9 w-full border border-input bg-card px-3 text-sm text-foreground outline-none focus-visible:border-ring"
          >
            <option value="">No preference</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Anything we should know?</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          maxLength={800}
          placeholder="Size, weight, budget, occasion..."
        />
      </div>

      <Button type="submit" disabled={pending} className="mt-1 self-start px-8">
        {pending ? 'Sending...' : 'Send enquiry'}
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        We use your number only to reply about this enquiry. No payment is taken online.
      </p>
    </form>
  )
}

const SHOP_REPLY = 'Pradip will call you back during shop hours to confirm your visit.'
