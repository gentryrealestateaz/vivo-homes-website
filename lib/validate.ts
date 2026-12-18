import { z } from "zod";
import {
  listingTypes,
  propertyTypes,
  type ListingType,
  type PropertyType,
} from "@/lib/site";

export type FieldErrors = Record<string, string>;

export type DealRecord = {
  source: "agent-form" | "sell-fast-page";
  role: "agent" | "homeowner";
  name: string;
  brokerage: string;
  phone: string;
  phoneNormalized: string;
  email: string;
  propertyAddress: string;
  city: string;
  listingType: ListingType;
  propertyType: PropertyType;
  askingPrice: number | null;
  notes: string;
};

export type MeetupRecord = {
  name: string;
  brokerage: string;
  email: string;
  phone: string;
  phoneNormalized: string;
};

type Parsed<T> = { ok: true; value: T } | { ok: false; errors: FieldErrors };

function oneLine(value: string) {
  return value.replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim();
}

export function normalizePhone(input: string) {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  if (digits.length === 10) return digits;
  return null;
}

export function parsePrice(raw: string) {
  const cleaned = raw.replace(/[$,\s]/g, "");
  if (!cleaned) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return Number.NaN;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 1 || value > 100_000_000) return Number.NaN;
  return Math.round(value);
}

function stringMap(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "string") out[key] = value;
    else if (typeof value === "number" && Number.isFinite(value)) out[key] = String(value);
  }
  return out;
}

const text = z.string().optional().default("");

const dealShape = z.object({
  source: text,
  role: text,
  name: text,
  brokerage: text,
  phone: text,
  email: text,
  propertyAddress: text,
  city: text,
  listingType: text,
  propertyType: text,
  askingPrice: text,
  notes: text,
  companyWebsite: text,
});

const meetupShape = z.object({
  name: text,
  brokerage: text,
  phone: text,
  email: text,
  companyWebsite: text,
});

function issuesToErrors(error: z.ZodError) {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function honeypotTripped(input: unknown) {
  const raw = stringMap(input);
  return Boolean(raw.companyWebsite && raw.companyWebsite.trim());
}

export function parseDeal(input: unknown): Parsed<DealRecord> {
  const parsed = dealShape.safeParse(stringMap(input));
  if (!parsed.success) return { ok: false, errors: issuesToErrors(parsed.error) };

  const data = parsed.data;
  const errors: FieldErrors = {};
  const name = oneLine(data.name);
  const brokerage = oneLine(data.brokerage);
  const email = oneLine(data.email).toLowerCase();
  const propertyAddress = oneLine(data.propertyAddress);
  const city = oneLine(data.city);
  const notes = data.notes.trim();
  const phoneNormalized = normalizePhone(data.phone);

  if (data.source !== "agent-form" && data.source !== "sell-fast-page") {
    errors.source = "Unknown form.";
  }
  if (data.role !== "agent" && data.role !== "homeowner") {
    errors.role = "Tell us if you are the owner or the agent.";
  }
  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > 80) errors.name = "Name is too long.";
  if (!phoneNormalized) errors.phone = "Enter a 10-digit phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    errors.email = "Enter a valid email.";
  }
  if (propertyAddress.length < 5) errors.propertyAddress = "Enter the property address.";
  else if (propertyAddress.length > 200) errors.propertyAddress = "Address is too long.";
  if (!(propertyTypes as readonly string[]).includes(data.propertyType)) {
    errors.propertyType = "Choose a property type.";
  }
  if (notes.length < 4) errors.notes = "Add a short note on condition.";
  else if (notes.length > 4000) errors.notes = "Notes are too long.";

  const role = data.role === "homeowner" ? "homeowner" : "agent";
  let listingType = data.listingType as ListingType;

  if (role === "agent") {
    if (brokerage.length < 2) errors.brokerage = "Enter your brokerage.";
    if (brokerage.length > 120) errors.brokerage = "Brokerage name is too long.";
    if (!(listingTypes as readonly string[]).includes(data.listingType)) {
      errors.listingType = "Choose MLS or off-market pocket.";
    }
  } else if (data.listingType && data.listingType !== "Owner Direct") {
    if (!(listingTypes as readonly string[]).includes(data.listingType)) {
      errors.listingType = "Choose a listing type.";
    }
  } else {
    listingType = "Owner Direct";
  }

  if (data.source === "sell-fast-page" && city.length < 2) {
    errors.city = "Choose the city.";
  } else if (city.length > 80) {
    errors.city = "City is too long.";
  }

  const priceRaw = data.askingPrice.trim();
  let askingPrice: number | null = null;
  if (!priceRaw) {
    if (role === "agent") errors.askingPrice = "Enter the asking or target price.";
  } else {
    const price = parsePrice(priceRaw);
    if (price == null || Number.isNaN(price)) {
      errors.askingPrice = "Use numbers only, like 425000.";
    } else {
      askingPrice = price;
    }
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      source: data.source as DealRecord["source"],
      role,
      name,
      brokerage,
      phone: oneLine(data.phone),
      phoneNormalized: phoneNormalized as string,
      email,
      propertyAddress,
      city,
      listingType,
      propertyType: data.propertyType as PropertyType,
      askingPrice,
      notes,
    },
  };
}

export function parseMeetup(input: unknown): Parsed<MeetupRecord> {
  const parsed = meetupShape.safeParse(stringMap(input));
  if (!parsed.success) return { ok: false, errors: issuesToErrors(parsed.error) };
  const data = parsed.data;
  const errors: FieldErrors = {};
  const name = oneLine(data.name);
  const brokerage = oneLine(data.brokerage);
  const email = oneLine(data.email).toLowerCase();
  const phoneNormalized = normalizePhone(data.phone);

  if (name.length < 2 || name.length > 80) errors.name = "Enter your name.";
  if (brokerage.length < 2 || brokerage.length > 120) errors.brokerage = "Enter your brokerage.";
  if (!phoneNormalized) errors.phone = "Enter a 10-digit phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    errors.email = "Enter a valid email.";
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      name,
      brokerage,
      email,
      phone: oneLine(data.phone),
      phoneNormalized: phoneNormalized as string,
    },
  };
}
