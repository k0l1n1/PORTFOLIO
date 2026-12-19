export interface ContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly message: string;
}

export type ContactField = keyof ContactFormValues;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";

export type ContactSubmitResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly message: string; readonly fieldErrors?: ContactFieldErrors };
