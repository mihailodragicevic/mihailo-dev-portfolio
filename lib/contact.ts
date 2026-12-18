/** Provera kontakt forme. Koriste je i pregledač i server. */
export type ContactInput = {
  name: string;
  email: string;
  message: string;
  color: string;
};

export type ContactError = "name" | "email" | "message";

const EMAIL = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]{2,}$/;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
/** Jedan red: bez preloma, da niko ne ubaci dodatna zaglavlja u mejl. */
const line = (value: unknown) => text(value).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();

export function readContact(raw: Record<string, unknown>): {
  data: ContactInput;
  errors: ContactError[];
} {
  const data = {
    name: line(raw.name),
    email: line(raw.email),
    message: text(raw.message),
    color: line(raw.color).slice(0, 40),
  };
  const errors: ContactError[] = [];
  if (data.name.length < 2 || data.name.length > 100) errors.push("name");
  if (data.email.length > 254 || !EMAIL.test(data.email)) errors.push("email");
  if (data.message.length < 10 || data.message.length > 5000) errors.push("message");
  return { data, errors };
}
