export const CONTACT_LIMITS = {
  name: 200,
  email: 254,
  message: 5000,
} as const;

/**
 * Intentionally permissive: strict e-mail validation happens at send time.
 * This mostly rejects missing @, spaces and line breaks.
 */
const EMAIL_PATTERN = /^[^\s@,;:<>"'\\]+@[^\s@,;:<>"'\\]+\.[^\s@,;:<>"'\\]{2,}$/;

/** Neutralizes header injection through a field reused in the Subject. */
export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function isContactEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactValidation =
  | { status: "valid"; values: ContactValues }
  | { status: "honeypot" }
  | { status: "malformed" }
  | { status: "missing" }
  | { status: "invalid" };

/**
 * Validates an already-deserialized form body. Statuses map to the route's
 * HTTP answers: `malformed` is a non-object payload, `invalid` a wrong type or
 * length.
 */
export function validateContactPayload(payload: unknown): ContactValidation {
  if (typeof payload !== "object" || payload === null) {
    return { status: "malformed" };
  }

  const { name, email, message, website } = payload as Record<string, unknown>;

  if (typeof website === "string" && website.trim() !== "") {
    return { status: "honeypot" };
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return { status: "invalid" };
  }

  const values: ContactValues = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  };

  if (!values.name || !values.email || !values.message) {
    return { status: "missing" };
  }

  if (
    values.name.length > CONTACT_LIMITS.name ||
    values.email.length > CONTACT_LIMITS.email ||
    values.message.length > CONTACT_LIMITS.message ||
    !isContactEmail(values.email)
  ) {
    return { status: "invalid" };
  }

  return { status: "valid", values };
}
