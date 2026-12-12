import { getMicrosoftGraphAccessToken, MAIL_SCOPE } from '@/lib/microsoft-graph/auth';

export type DemoBookingNotificationInput = {
  name: string;
  email: string;
  company: string;
  formattedDateTime: string;
  teamsJoinUrl?: string;
  eventWebLink?: string;
  source?: string;
  industry?: string;
  landingPage?: string;
  referrer?: string;
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function getNotifyAddress(accessToken: string): Promise<string> {
  const configured = process.env.DEMO_NOTIFY_EMAIL?.trim();
  if (configured) return configured;

  const response = await fetch(
    'https://graph.microsoft.com/v1.0/me?$select=mail,userPrincipalName',
    { headers: { Authorization: `Bearer ${accessToken}` }, cache: 'no-store' }
  );
  if (!response.ok) {
    throw new Error(`Could not read the organiser's address: ${await response.text()}`);
  }
  const me = (await response.json()) as { mail?: string; userPrincipalName?: string };
  const address = me.mail || me.userPrincipalName;
  if (!address) throw new Error("The organiser's mailbox has no email address.");
  return address;
}

/**
 * Emails the calendar owner (or DEMO_NOTIFY_EMAIL) that a demo was booked.
 * Needs the Mail.Send permission on the Microsoft refresh token; re-run
 * /api/microsoft/auth once to grant it.
 */
export async function sendDemoBookingNotification(
  input: DemoBookingNotificationInput
): Promise<void> {
  const accessToken = await getMicrosoftGraphAccessToken(MAIL_SCOPE);
  const to = await getNotifyAddress(accessToken);

  const rows: Array<[string, string | undefined]> = [
    ['When', input.formattedDateTime],
    ['Name', input.name],
    ['Email', input.email],
    ['Company', input.company],
    ['Source', input.source],
    ['Industry page', input.industry],
    ['Booking page', input.landingPage],
    ['Referrer', input.referrer],
  ];

  const html = [
    '<p>A new demo has been booked on yoursafetyportal.com.au.</p>',
    '<table cellpadding="4" style="border-collapse:collapse">',
    ...rows
      .filter(([, value]) => value)
      .map(
        ([label, value]) =>
          `<tr><td><strong>${label}</strong></td><td>${escapeHtml(value as string)}</td></tr>`
      ),
    '</table>',
    input.teamsJoinUrl
      ? `<p><a href="${escapeHtml(input.teamsJoinUrl)}">Teams meeting link</a></p>`
      : '',
    input.eventWebLink
      ? `<p><a href="${escapeHtml(input.eventWebLink)}">Open in Outlook calendar</a></p>`
      : '',
  ].join('');

  const response = await fetch('https://graph.microsoft.com/v1.0/me/sendMail', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: {
        subject: `New demo booking: ${input.company} (${input.formattedDateTime})`,
        body: { contentType: 'HTML', content: html },
        toRecipients: [{ emailAddress: { address: to } }],
        replyTo: [{ emailAddress: { address: input.email, name: input.name } }],
      },
      saveToSentItems: false,
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to send demo booking notification: ${await response.text()}`);
  }
}
