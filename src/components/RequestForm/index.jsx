import { useForm } from 'react-hook-form'
import { useId, useState } from 'react'
import { sendForm } from '../../utils/api'
import s from './style.module.css'

const fields = [
  { name: 'name', label: 'Name', type: 'text', validate: v => v.trim().length >= 2 || 'Enter your name.' },
  { name: 'phone', label: 'Phone number', type: 'tel', validate: v =>
    (/^\+?[\d\s()-]+$/.test(v.trim()) && /^\d{7,15}$/.test(v.replace(/\D/g, ''))) || 'Enter a phone number with 7 to 15 digits.' },
  { name: 'email', label: 'Email', type: 'email', validate: v =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.' },
]

export default function RequestForm({ order, onSuccess, onPending }) {
  const prefix = useId()
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm()

  async function submit(values) {
    onPending?.(true)
    try {
      const fields = Object.fromEntries(Object.entries(values).map(([key, v]) => [key, v.trim()]))
      await sendForm(fields, order)
      reset()
      setSent(true)
      onSuccess?.()
    } catch {
      setError('root', { message: 'Could not send the request. Please try again.' })
    } finally {
      onPending?.(false)
    }
  }

  return <form className={s.form + (order ? '' : ' ' + s.offer)} noValidate onSubmit={handleSubmit(submit)}>
    {fields.map(({ name, type, label, validate }) =>
      <div key={name}>
        <input {...register(name, { validate })} placeholder={label} aria-label={label}
          autoComplete={type === 'text' ? 'name' : type} type={type} maxLength={120} required
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? prefix + name : undefined}
          readOnly={isSubmitting || sent} />
        {errors[name] && <small role="alert" id={prefix + name}>{errors[name].message}</small>}
      </div>
    )}
    {errors.root && <small role="alert">{errors.root.message}</small>}
    <button type="submit" className="button" disabled={isSubmitting || sent}>
      {isSubmitting ? 'Sending…' : order ? 'Order' : sent ? 'Request submitted' : 'Get a discount'}
    </button>
    {sent && !order && <p role="status">Thank you! Your discount request was received.</p>}
  </form>
}
