'use server';

import { getDb } from '@/lib/db';

export type ContactState = {
  status: 'idle' | 'ok' | 'error';
  message: string;
  name?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const trap = String(formData.get('company') ?? '').trim();

  /* a filled honeypot means a script, not a person: say nothing, write nothing */
  if (trap) return { status: 'ok', message: 'Thanks, that landed.' };

  if (name.length < 2) {
    return { status: 'error', message: 'I need a name to call you by.' };
  }
  if (name.length > 80) {
    return { status: 'error', message: 'That name is a bit long. Keep it under 80 characters.' };
  }
  if (!EMAIL.test(email) || email.length > 160) {
    return { status: 'error', message: 'That email does not look right. Check it and send again.' };
  }
  if (message.length < 10) {
    return { status: 'error', message: 'Tell me a little more, ten characters at least.' };
  }
  if (message.length > 2000) {
    return { status: 'error', message: 'That is over 2000 characters. Trim it and send again.' };
  }

  try {
    const db = await getDb();
    await db.collection('messages').insertOne({
      name,
      email,
      message,
      source: 'portfolio',
      createdAt: new Date(),
    });
    return {
      status: 'ok',
      name: name.split(' ')[0],
      message: `Got it. I'll come back to you at ${email}.`,
    };
  } catch {
    return {
      status: 'error',
      message: 'That did not go through on my side. Send it again, or email me at mohamed.adel.saleh77@gmail.com.',
    };
  }
}
