export const BRAND_NAME =
  process.env.NEXT_PUBLIC_BRAND_NAME || "Božična zgodba z vami";

export const COMPANY = {
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME || "",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "",
  taxId: process.env.NEXT_PUBLIC_COMPANY_TAX_ID || "",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "",
};

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const ORDER_DEADLINE_ISO = "2026-12-23T23:59:59+01:00";

export function hasStripe(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function hasWebhookSecret(): boolean {
  return Boolean(process.env.STRIPE_WEBHOOK_SECRET);
}

export function hasBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export function hasResend(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);
}

export function hasPixazo(): boolean {
  return Boolean(process.env.PIXAZO_API_KEY);
}

export function isDemoMode(): boolean {
  return !hasStripe();
}

export function companyValue(value: string, placeholder: string): string {
  return value && value.trim() ? value : placeholder;
}