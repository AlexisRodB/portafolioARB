import { getProfile } from '@/config/container';

const { contact } = getProfile();

export function createGmailComposeUrl({ name = '', email = '', message = '' } = {}) {
  const query = new URLSearchParams({ view: 'cm', fs: '1', to: contact.email });

  if (name) {
    query.set('su', `${contact.emailSubject}: ${name}`);
  }

  if (email || message) {
    query.set('body', `Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
  }

  return `https://mail.google.com/mail/?${query}`;
}
