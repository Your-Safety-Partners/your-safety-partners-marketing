import {
  getDemoSchedulingConfig,
  isIsoDate,
  isTimeValue,
} from '@/lib/demo-scheduling/config';
import { formatDemoDateTime } from '@/lib/demo-scheduling/timezone';
import { getMicrosoftGraphAccessToken } from '@/lib/microsoft-graph/auth';
import { isDemoSlotAvailable } from '@/lib/microsoft-graph/availability';
import { escapeHtml, sendDemoBookingNotification } from '@/lib/microsoft-graph/notify';

export type BookDemoEventInput = {
  name: string;
  email: string;
  company: string;
  preferredDate: string;
  preferredTime: string;
  source?: string;
  industry?: string;
  landingPage?: string;
  referrer?: string;
};

type CreateEventResponse = {
  id?: string;
  onlineMeeting?: { joinUrl?: string };
  webLink?: string;
};

function getSlotDateTimes(date: string, time: string, slotMinutes: number, timeZone: string) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const endTotalMinutes = hour * 60 + minute + slotMinutes;
  const endHour = Math.floor(endTotalMinutes / 60);
  const endMinute = endTotalMinutes % 60;

  const startDateTime = `${date}T${time}:00`;
  const endDateTime = `${date}T${String(endHour).padStart(2, '0')}:${String(endMinute).padStart(2, '0')}:00`;

  return { startDateTime, endDateTime, timeZone };
}

export async function createTeamsDemoEvent(
  input: BookDemoEventInput
): Promise<{ formattedDateTime: string; teamsJoinUrl?: string }> {
  const {
    name,
    email,
    company,
    preferredDate,
    preferredTime,
    source,
    industry,
    landingPage,
    referrer,
  } = input;

  if (!isIsoDate(preferredDate) || !isTimeValue(preferredTime)) {
    throw new Error('Invalid demo date or time.');
  }

  const config = getDemoSchedulingConfig();
  const slotStillAvailable = await isDemoSlotAvailable(preferredDate, preferredTime);

  if (!slotStillAvailable) {
    throw new Error('That time slot is no longer available. Please choose another time.');
  }

  const accessToken = await getMicrosoftGraphAccessToken();
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    company: escapeHtml(company),
    source: source ? escapeHtml(source) : '',
    industry: industry ? escapeHtml(industry) : '',
    landingPage: landingPage ? escapeHtml(landingPage) : '',
    referrer: referrer ? escapeHtml(referrer) : '',
  };
  const { startDateTime, endDateTime, timeZone } = getSlotDateTimes(
    preferredDate,
    preferredTime,
    config.slotMinutes,
    config.timezone
  );

  const response = await fetch('https://graph.microsoft.com/v1.0/me/events', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      subject: `Your Safety Portal demo — ${company}`,
      body: {
        contentType: 'HTML',
        content: [
          `<p><strong>Demo booked via yoursafetyportal.com.au</strong></p>`,
          `<p><strong>Name:</strong> ${safe.name}</p>`,
          `<p><strong>Email:</strong> ${safe.email}</p>`,
          `<p><strong>Company:</strong> ${safe.company}</p>`,
          safe.source ? `<p><strong>Source:</strong> ${safe.source}</p>` : '',
          safe.industry ? `<p><strong>Industry page:</strong> ${safe.industry}</p>` : '',
          safe.landingPage ? `<p><strong>Booking page URL:</strong> ${safe.landingPage}</p>` : '',
          safe.referrer ? `<p><strong>Referrer:</strong> ${safe.referrer}</p>` : '',
        ].join(''),
      },
      start: { dateTime: startDateTime, timeZone },
      end: { dateTime: endDateTime, timeZone },
      attendees: [
        {
          emailAddress: { address: email, name },
          type: 'required',
        },
      ],
      isOnlineMeeting: true,
      onlineMeetingProvider: 'teamsForBusiness',
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Failed to create Teams calendar event: ${detail}`);
  }

  const event = (await response.json()) as CreateEventResponse;
  const formattedDateTime = formatDemoDateTime(preferredDate, preferredTime, config.timezone);

  // Outlook never emails the organiser about an event they created, so send
  // the organiser a separate notification. Never fail the booking over it.
  try {
    await sendDemoBookingNotification({
      name,
      email,
      company,
      formattedDateTime,
      teamsJoinUrl: event.onlineMeeting?.joinUrl,
      eventWebLink: event.webLink,
      source,
      industry,
      landingPage,
      referrer,
    });
  } catch (error) {
    console.error('Demo booked, but the organiser notification email failed:', error);
  }

  return {
    formattedDateTime,
    teamsJoinUrl: event.onlineMeeting?.joinUrl,
  };
}
