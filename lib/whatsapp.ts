import { CONTACT } from './data';

/** Build a wa.me link that opens a chat with Francis, message pre-typed. */
export function whatsappLink(message: string): string {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Message for a full project enquiry started from the "Start a project" form. */
export function composeProjectMessage(fields: {
  name?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
}): string {
  const lines = ["Hi Francis, I'd like to start a project with GraceGate.", ''];
  if (fields.service) lines.push(`Service: ${fields.service}`);
  if (fields.budget) lines.push(`Budget: ${fields.budget}`);
  if (fields.timeline) lines.push(`Timeline: ${fields.timeline}`);
  if (fields.message?.trim()) lines.push('', `Details: ${fields.message.trim()}`);
  if (fields.name?.trim()) lines.push('', `— ${fields.name.trim()}`);
  return lines.join('\n');
}

/** Message for a specific priced package the client is ready to go ahead with. */
export function composePackageMessage(fields: { service?: string; packageName: string; price?: string }): string {
  const forService = fields.service ? ` for ${fields.service}` : '';
  const price = fields.price && fields.price !== 'Quote' ? ` (${fields.price})` : '';
  return `Hi Francis, I'd like to go ahead with the ${fields.packageName} package${price}${forService}. Please let me know the next steps.`;
}
