import type { ContactFieldErrors, ContactFormValues, ContactSubmitResult } from "@/types/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ValidationLimits {
  readonly nameMaxLength: number;
  readonly messageMaxLength: number;
}

/** Validate contact form values on the client before sending them. */
export function validateContactForm(
  values: ContactFormValues,
  limits: ValidationLimits,
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > limits.nameMaxLength) {
    errors.name = `Please keep your name under ${limits.nameMaxLength} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length > limits.messageMaxLength) {
    errors.message = `Please keep your message under ${limits.messageMaxLength} characters.`;
  }

  return errors;
}

function readFormspreeError(body: unknown): string | null {
  if (typeof body !== "object" || body === null) {
    return null;
  }
  const record = body as Record<string, unknown>;

  if (typeof record.error === "string" && record.error.trim()) {
    return record.error;
  }

  if (Array.isArray(record.errors)) {
    const messages = record.errors
      .map((item) => {
        if (typeof item === "object" && item !== null) {
          const message = (item as Record<string, unknown>).message;
          return typeof message === "string" ? message : null;
        }
        return null;
      })
      .filter((message): message is string => message !== null && message.trim().length > 0);

    if (messages.length > 0) {
      return messages.join(" ");
    }
  }

  return null;
}

interface SubmitContactOptions {
  readonly endpoint: string;
  readonly values: ContactFormValues;
  readonly honeypot?: string;
  readonly signal?: AbortSignal;
}

/**
 * Send the contact form to Formspree.
 * Always resolves to a typed result so the UI never has to handle raw errors.
 */
export async function submitContactForm({
  endpoint,
  values,
  honeypot = "",
  signal,
}: SubmitContactOptions): Promise<ContactSubmitResult> {
  const payload = {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
    ...(honeypot ? { _gotcha: honeypot } : {}),
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal,
    });

    if (response.ok) {
      return { ok: true };
    }

    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    const serverMessage = readFormspreeError(body);

    if (response.status === 429) {
      return {
        ok: false,
        message: "Too many messages were sent. Please wait a moment and try again.",
      };
    }

    return {
      ok: false,
      message:
        serverMessage ?? "Your message could not be sent. Please try again or email me directly.",
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return { ok: false, message: "The request timed out. Please try again." };
    }
    return {
      ok: false,
      message: "A network error stopped the message. Please try again or email me directly.",
    };
  }
}
