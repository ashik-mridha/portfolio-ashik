// Shared by the contact form (client) and /api/contact (server).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 80, email: 120, subject: 120, messageMin: 10, message: 2000 };

export function validateContact(input) {
  const values = {
    name: String(input?.name ?? "").trim(),
    email: String(input?.email ?? "").trim(),
    subject: String(input?.subject ?? "").trim(),
    message: String(input?.message ?? "").trim(),
  };
  const errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  else if (values.name.length > LIMITS.name) errors.name = `Keep it under ${LIMITS.name} characters.`;
  if (!EMAIL_RE.test(values.email) || values.email.length > LIMITS.email) errors.email = "Please enter a valid email address.";
  if (values.subject.length < 3) errors.subject = "Please add a short subject.";
  else if (values.subject.length > LIMITS.subject) errors.subject = `Keep it under ${LIMITS.subject} characters.`;
  if (values.message.length < LIMITS.messageMin) errors.message = `Message should be at least ${LIMITS.messageMin} characters.`;
  else if (values.message.length > LIMITS.message) errors.message = `Keep it under ${LIMITS.message} characters.`;
  return { values, errors, ok: Object.keys(errors).length === 0 };
}
