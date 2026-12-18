"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { ContactList } from "@/components/contact-list";
import { listingTypes, markets, propertyTypes, site } from "@/lib/site";
import { parseDeal, parseMeetup, type FieldErrors } from "@/lib/validate";

const fieldClass =
  "w-full border border-black/15 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-black";

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-sm text-ink/55">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SuccessPanel({
  title,
  body,
  reference,
  resetHref,
  onReset,
}: {
  title: string;
  body: string;
  reference?: string;
  resetHref: string;
  onReset?: () => void;
}) {
  return (
    <div role="status" className="border border-black/10 bg-white p-6 sm:p-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink/50">Received</p>
      <h3 tabIndex={-1} className="mt-3 font-serif text-4xl font-light tracking-[0.02em] text-ink-deep">
        {title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{body}</p>
      <div className="mt-6">
        <ContactList />
      </div>
      {reference ? <p className="mt-6 text-sm text-ink/60">Reference {reference}</p> : null}
      <p className="mt-4 text-sm leading-relaxed text-ink/70">
        {site.licensee} · {site.licenseLabel} · Brokered by {site.broker} · {site.addressFull}
      </p>
      {onReset ? (
        <button type="button" onClick={onReset} className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          Send another
        </button>
      ) : (
        <Link href={resetHref} className="mt-6 inline-flex text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          Send another
        </Link>
      )}
    </div>
  );
}

function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>
        Company website
        <input
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}

function useFormState(initialDone: boolean) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(initialDone);
  const [reference, setReference] = useState<string | undefined>(undefined);
  const [honeypot, setHoneypot] = useState("");
  return {
    errors,
    setErrors,
    formError,
    setFormError,
    pending,
    setPending,
    done,
    setDone,
    reference,
    setReference,
    honeypot,
    setHoneypot,
  };
}

async function postJson(url: string, body: Record<string, string>) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json()) as {
    ok?: boolean;
    message?: string;
    errors?: FieldErrors;
    reference?: string;
  };
  return { response, data };
}

export function DealForm({
  source,
  submitted = false,
  reference,
}: {
  source: "agent-form" | "sell-fast-page";
  submitted?: boolean;
  reference?: string;
}) {
  const state = useFormState(submitted);
  const [role, setRole] = useState<"agent" | "homeowner">(
    source === "agent-form" ? "agent" : "homeowner",
  );
  const agent = role === "agent";
  const prefix = source === "agent-form" ? "deal" : "offer";
  const resetHref = source === "agent-form" ? "/#submit-deal" : "/sell-my-house-fast-arizona#cash-offer";

  if (state.done || submitted) {
    return (
      <SuccessPanel
        title="We have the property."
        body="Text Josh if you want to add anything now. Text gets the fastest response. This submission is a request for a cash offer. It is not a listing agreement."
        reference={state.reference ?? reference}
        resetHref={resetHref}
        onReset={
          state.done && !submitted
            ? () => {
                state.setDone(false);
                state.setReference(undefined);
                state.setErrors({});
                state.setFormError("");
              }
            : undefined
        }
      />
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<
      string,
      string
    >;
    const parsed = parseDeal(body);
    if (!parsed.ok) {
      state.setErrors(parsed.errors);
      state.setFormError("Please correct the highlighted fields.");
      return;
    }
    state.setErrors({});
    state.setFormError("");
    state.setPending(true);
    try {
      const { response, data } = await postJson("/api/deals", body);
      if (!response.ok || !data.ok) {
        state.setErrors(data.errors ?? {});
        state.setFormError(data.message ?? "We could not send that. Text Josh instead.");
        return;
      }
      state.setReference(data.reference);
      state.setDone(true);
    } catch {
      state.setFormError(
        `We could not send that. Text Josh at ${site.phoneCompact}. Text gets the fastest response.`,
      );
    } finally {
      state.setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      action="/api/deals"
      method="post"
      noValidate
      className="relative border border-black/10 bg-white p-5 sm:p-8"
    >
      <h3 className="font-serif text-4xl font-light tracking-[0.02em] text-ink-deep">
        Contact the Team
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65">
        Text gets the fastest response if you would rather not fill this out. A submission is a
        request for an offer, not a listing agreement.
      </p>

      {state.formError ? (
        <div
          role="alert"
          className="mt-4 border border-error/30 bg-white px-4 py-3 text-sm font-medium text-error"
        >
          {state.formError}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4">
        <input type="hidden" name="source" value={source} />
        <Honeypot value={state.honeypot} onChange={state.setHoneypot} />

        {source === "sell-fast-page" ? (
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-ink">I am the</legend>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["homeowner", "Homeowner"],
                  ["agent", "Agent"],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className={`cursor-pointer border px-3 py-3 text-center text-[12px] font-medium uppercase tracking-[0.14em] ${
                    role === value ? "border-black bg-black text-white" : "border-black/15 text-ink"
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={value}
                    checked={role === value}
                    onChange={() => setRole(value)}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
            {state.errors.role ? <p className="mt-1.5 text-sm font-medium text-error">{state.errors.role}</p> : null}
          </fieldset>
        ) : (
          <input type="hidden" name="role" value="agent" />
        )}

        <Field id={`${prefix}-name`} label={agent ? "Agent name" : "Your name"} error={state.errors.name}>
          <input
            id={`${prefix}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(state.errors.name)}
            aria-describedby={state.errors.name ? `${prefix}-name-error` : undefined}
            className={fieldClass}
          />
        </Field>

        {agent ? (
          <Field id={`${prefix}-brokerage`} label="Brokerage" error={state.errors.brokerage}>
            <input
              id={`${prefix}-brokerage`}
              name="brokerage"
              autoComplete="organization"
              required
              aria-invalid={Boolean(state.errors.brokerage)}
              aria-describedby={state.errors.brokerage ? `${prefix}-brokerage-error` : undefined}
              className={fieldClass}
            />
          </Field>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`${prefix}-phone`} label="Phone" error={state.errors.phone}>
            <input
              id={`${prefix}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              placeholder="(602) 555-0100"
              aria-invalid={Boolean(state.errors.phone)}
              aria-describedby={state.errors.phone ? `${prefix}-phone-error` : undefined}
              className={fieldClass}
            />
          </Field>
          <Field id={`${prefix}-email`} label="Email" error={state.errors.email}>
            <input
              id={`${prefix}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(state.errors.email)}
              aria-describedby={state.errors.email ? `${prefix}-email-error` : undefined}
              className={fieldClass}
            />
          </Field>
        </div>

        <Field id={`${prefix}-address`} label="Property address" error={state.errors.propertyAddress}>
          <input
            id={`${prefix}-address`}
            name="propertyAddress"
            autoComplete="street-address"
            required
            aria-invalid={Boolean(state.errors.propertyAddress)}
            aria-describedby={state.errors.propertyAddress ? `${prefix}-address-error` : undefined}
            className={fieldClass}
          />
        </Field>

        {source === "sell-fast-page" ? (
          <Field id={`${prefix}-city`} label="City" error={state.errors.city}>
            <select
              id={`${prefix}-city`}
              name="city"
              required
              defaultValue=""
              aria-invalid={Boolean(state.errors.city)}
              aria-describedby={state.errors.city ? `${prefix}-city-error` : undefined}
              className={fieldClass}
            >
              <option value="" disabled>
                Choose a city
              </option>
              {markets.map((market) => (
                <option key={market.id} value={market.name}>
                  {market.name}
                </option>
              ))}
              <option value="East Valley">East Valley</option>
              <option value="West Valley">West Valley</option>
              <option value="Northern Arizona">Northern Arizona</option>
              <option value="Other Arizona">Other Arizona</option>
            </select>
          </Field>
        ) : null}

        {agent ? (
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-ink">Listing type</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {listingTypes.map((value) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 border border-black/15 px-3 py-3 text-sm has-[:checked]:border-black has-[:checked]:bg-black has-[:checked]:text-white"
                >
                  <input type="radio" name="listingType" value={value} defaultChecked={value === "MLS"} required />
                  {value}
                </label>
              ))}
            </div>
            {state.errors.listingType ? (
              <p className="mt-1.5 text-sm font-medium text-error">{state.errors.listingType}</p>
            ) : null}
          </fieldset>
        ) : (
          <input type="hidden" name="listingType" value="Owner Direct" />
        )}

        <Field id={`${prefix}-type`} label="Property type" error={state.errors.propertyType}>
          <select
            id={`${prefix}-type`}
            name="propertyType"
            required
            defaultValue="Single Family"
            aria-invalid={Boolean(state.errors.propertyType)}
            aria-describedby={state.errors.propertyType ? `${prefix}-type-error` : undefined}
            className={fieldClass}
          >
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={`${prefix}-price`}
          label={agent ? "Asking / target price" : "Asking / target price (optional)"}
          hint="Dollars only, like 425000."
          error={state.errors.askingPrice}
        >
          <input
            id={`${prefix}-price`}
            name="askingPrice"
            inputMode="decimal"
            required={agent}
            placeholder="425000"
            aria-invalid={Boolean(state.errors.askingPrice)}
            aria-describedby={state.errors.askingPrice ? `${prefix}-price-error` : undefined}
            className={fieldClass}
          />
        </Field>

        <Field id={`${prefix}-notes`} label="Condition and notes" error={state.errors.notes}>
          <textarea
            id={`${prefix}-notes`}
            name="notes"
            required
            rows={5}
            placeholder="Roof, vacancy, tenants, what the seller wants, anything an agent should know."
            aria-invalid={Boolean(state.errors.notes)}
            aria-describedby={state.errors.notes ? `${prefix}-notes-error` : undefined}
            className={fieldClass}
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={state.pending}
        className="mt-6 inline-flex w-full items-center justify-center border border-black bg-black px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {state.pending ? "Sending…" : "Contact the Team"}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink/60">
        {site.licensee} · {site.licenseLabel} · Brokered by {site.broker}. Equal Housing Opportunity.
        Prefer to text?{" "}
        <a href={site.smsHref} className="font-medium underline underline-offset-4">
          Text Josh on the team today · {site.phoneCompact}
        </a>
        .
      </p>
    </form>
  );
}

export function MeetupForm({
  submitted = false,
  reference,
}: {
  submitted?: boolean;
  reference?: string;
}) {
  const state = useFormState(submitted);

  if (state.done || submitted) {
    return (
      <SuccessPanel
        title="You are on the list."
        body="Josh will follow up by text with the next meetup. Text gets the fastest response."
        reference={state.reference ?? reference}
        resetHref="/#meetups"
        onReset={
          state.done && !submitted
            ? () => {
                state.setDone(false);
                state.setReference(undefined);
                state.setErrors({});
                state.setFormError("");
              }
            : undefined
        }
      />
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<
      string,
      string
    >;
    const parsed = parseMeetup(body);
    if (!parsed.ok) {
      state.setErrors(parsed.errors);
      state.setFormError("Please correct the highlighted fields.");
      return;
    }
    state.setErrors({});
    state.setFormError("");
    state.setPending(true);
    try {
      const { response, data } = await postJson("/api/meetups", body);
      if (!response.ok || !data.ok) {
        state.setErrors(data.errors ?? {});
        state.setFormError(data.message ?? "We could not send that. Text Josh instead.");
        return;
      }
      state.setReference(data.reference);
      state.setDone(true);
    } catch {
      state.setFormError(
        `We could not send that. Text Josh at ${site.phoneCompact}. Text gets the fastest response.`,
      );
    } finally {
      state.setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      action="/api/meetups"
      method="post"
      noValidate
      className="relative border border-black/10 bg-white p-5 sm:p-8"
    >
      <h3 className="font-serif text-4xl font-light tracking-[0.02em] text-ink-deep">Request a seat</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65">
        Name, brokerage, email, and phone. Josh will text you the next in-person meetup.
      </p>
      {state.formError ? (
        <div role="alert" className="mt-4 border border-error/30 bg-white px-4 py-3 text-sm font-medium text-error">
          {state.formError}
        </div>
      ) : null}
      <div className="mt-6 grid gap-4">
        <Honeypot value={state.honeypot} onChange={state.setHoneypot} />
        <Field id="meetup-name" label="Name" error={state.errors.name}>
          <input id="meetup-name" name="name" autoComplete="name" required className={fieldClass} />
        </Field>
        <Field id="meetup-brokerage" label="Brokerage" error={state.errors.brokerage}>
          <input
            id="meetup-brokerage"
            name="brokerage"
            autoComplete="organization"
            required
            className={fieldClass}
          />
        </Field>
        <Field id="meetup-email" label="Email" error={state.errors.email}>
          <input id="meetup-email" name="email" type="email" autoComplete="email" required className={fieldClass} />
        </Field>
        <Field id="meetup-phone" label="Phone" error={state.errors.phone}>
          <input
            id="meetup-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className={fieldClass}
          />
        </Field>
      </div>
      <button
        type="submit"
        disabled={state.pending}
        className="mt-6 inline-flex w-full items-center justify-center border border-black bg-black px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {state.pending ? "Sending…" : "RSVP"}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink/60">
        Brokered by {site.broker}.{" "}
        <a href={site.smsHref} className="font-medium underline underline-offset-4">
          Text Josh on the team today · {site.phoneCompact}
        </a>{" "}
        if you need a seat sooner.
      </p>
    </form>
  );
}
