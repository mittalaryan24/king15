'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { services } from '@/content/services';
import { site } from '@/content/site';
import { waDigits } from '@/lib/contact';
import { EVENTS, trackEvent } from '@/lib/analytics';

/**
 * Booking form — the blueprint's exact field list: Name, Phone, Service, Date,
 * Location, Budget, Message.
 *
 * WHERE SUBMISSIONS GO. Straight into WhatsApp, as a pre-composed message to
 * the studio's number. That is a deliberate choice over an email backend:
 *
 *   - it needs no server, no database, no API key and no inbox to monitor, so
 *     there is nothing that can quietly stop working after launch. A form that
 *     silently drops enquiries is worse than no form.
 *   - it has no spam surface. There is no endpoint to POST to, so there is
 *     nothing to rate-limit and nothing to protect with a captcha.
 *   - it lands in the channel the blueprint already names as the lead route,
 *     with the customer's own WhatsApp as the thread — so the reply goes to a
 *     real conversation rather than into an email chain.
 *
 * The trade-off, stated plainly: nothing is recorded on our side. If the
 * visitor abandons WhatsApp before pressing send, that enquiry is lost and
 * there is no record it ever existed. A `booking_form_submit` analytics event
 * fires at the handoff so the gap between submissions and messages received is
 * at least measurable.
 *
 * WITHOUT JAVASCRIPT the form cannot compose a link, so the WhatsApp, call and
 * email routes are rendered as real links beside it rather than being reachable
 * only through the form.
 */

const BUDGETS = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  'Over ₹1,00,000',
  'Not sure yet',
] as const;

interface Values {
  name: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  budget: string;
  message: string;
}

const EMPTY: Values = {
  name: '',
  phone: '',
  service: '',
  date: '',
  location: '',
  budget: '',
  message: '',
};

type Errors = Partial<Record<keyof Values, string>>;

/**
 * Module scope, not inside the component. A component declared during render
 * is a NEW component type on every render, so React unmounts and remounts it
 * each time — which would reset anything stateful inside it and throws away
 * the DOM node the error message lives in on every keystroke.
 */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[0.8125rem] text-[#b3261e]">
      {message}
    </p>
  );
}

/**
 * Indian mobile numbers are ten digits starting 6–9, and people type them with
 * spaces, dashes, a leading 0 or a +91. All of those are accepted and the
 * digits are what get validated.
 */
function validate(v: Values): Errors {
  const errors: Errors = {};

  if (!v.name.trim()) errors.name = 'Please enter your name.';

  const digits = v.phone.replace(/\D/g, '');
  const local = digits.replace(/^(91|0)/, '');
  if (!v.phone.trim()) errors.phone = 'Please enter a phone number.';
  else if (!/^[6-9]\d{9}$/.test(local))
    errors.phone = 'Please enter a 10-digit Indian mobile number.';

  if (!v.service) errors.service = 'Please choose a service.';
  if (!v.location.trim()) errors.location = 'Please tell us where the shoot is.';

  return errors;
}

export function BookingForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const dateRef = useRef<HTMLInputElement>(null);

  /* `min` is written straight to the DOM node rather than held in state.
     Today's date cannot be computed during render — the server and the browser
     disagree whenever they are on opposite sides of midnight in the visitor's
     timezone, which is a hydration mismatch — and putting it in state would
     re-render the whole form on mount to set one attribute. */
  useEffect(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    dateRef.current?.setAttribute('min', local.toISOString().slice(0, 10));
  }, []);

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = e.target.value;
    setValues((v) => ({ ...v, [key]: next }));
    // Re-validate live only after a failed submit, so the form does not shout
    // at someone who is still filling in the first field.
    if (submitted) setErrors(validate({ ...values, [key]: next }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first problem rather than leaving a keyboard or
      // screen-reader user to hunt for it.
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    const lines = [
      'New enquiry from the KING15 website',
      '',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Service: ${values.service}`,
      values.date ? `Preferred date: ${values.date}` : null,
      `Location: ${values.location.trim()}`,
      values.budget ? `Budget: ${values.budget}` : null,
      values.message.trim() ? `\nDetails: ${values.message.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join('\n'))}`;

    trackEvent(EVENTS.bookingSubmit, { service: values.service, budget: values.budget });

    // A popup blocker can refuse window.open even inside a gesture; falling
    // back to a same-tab navigation means the enquiry still reaches WhatsApp.
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = url;

    setSent(true);
  };

  const field = (key: keyof Values) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    className: 'field',
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="card p-5 md:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Name <span aria-hidden="true" className="text-sky-deep">*</span>
          </label>
          <input {...field('name')} type="text" autoComplete="name" placeholder="Your name" />
          <FieldError id={`${uid}-name-error`} message={errors.name} />
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="field-label">
            Phone <span aria-hidden="true" className="text-sky-deep">*</span>
          </label>
          <input
            {...field('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
          />
          <FieldError id={`${uid}-phone-error`} message={errors.phone} />
        </div>

        <div>
          <label htmlFor={`${uid}-service`} className="field-label">
            Service <span aria-hidden="true" className="text-sky-deep">*</span>
          </label>
          <select {...field('service')}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
          <FieldError id={`${uid}-service-error`} message={errors.service} />
        </div>

        <div>
          <label htmlFor={`${uid}-date`} className="field-label">
            Preferred date
          </label>
          <input {...field('date')} ref={dateRef} type="date" />
        </div>

        <div>
          <label htmlFor={`${uid}-location`} className="field-label">
            Location <span aria-hidden="true" className="text-sky-deep">*</span>
          </label>
          <input
            {...field('location')}
            type="text"
            placeholder={`e.g. ${site.serviceAreas[1]}`}
          />
          <FieldError id={`${uid}-location-error`} message={errors.location} />
        </div>

        <div>
          <label htmlFor={`${uid}-budget`} className="field-label">
            Budget
          </label>
          <select {...field('budget')}>
            <option value="">Select a range</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className="field-label">
            Message
          </label>
          <textarea
            {...field('message')}
            rows={4}
            className="field min-h-28 resize-y py-3"
            placeholder="What does the day look like?"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto sm:px-8">
        Send on WhatsApp
      </button>

      <p className="mt-3 text-[0.8125rem] text-ink-soft">
        Opens WhatsApp with your details filled in. You press send.
      </p>

      {/* Announced rather than merely displayed — a visual-only confirmation
          tells a screen-reader user nothing about what just happened. */}
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 text-[0.875rem] font-medium text-sky-deep ${sent ? '' : 'sr-only'}`}
      >
        {sent
          ? 'WhatsApp should have opened with your enquiry ready to send. If it did not, message or call the studio directly.'
          : ''}
      </p>
    </form>
  );
}
