import { createBucketClient } from '@cosmicjs/sdk';
import { EmailTemplate, Campaign, GeneratedEmail, hasStatus } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getEmailTemplates(): Promise<EmailTemplate[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'email-templates' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as EmailTemplate[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch email templates');
  }
}

export async function getEmailTemplate(slug: string): Promise<EmailTemplate | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'email-templates', slug })
      .depth(1);
    return response.object as EmailTemplate;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch email template');
  }
}

export async function getCampaigns(): Promise<Campaign[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'campaigns' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as Campaign[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch campaigns');
  }
}

export async function getCampaign(slug: string): Promise<Campaign | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'campaigns', slug })
      .depth(1);
    return response.object as Campaign;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch campaign');
  }
}

export async function getGeneratedEmails(): Promise<GeneratedEmail[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'generated-emails' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as GeneratedEmail[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch generated emails');
  }
}

export async function getGeneratedEmail(slug: string): Promise<GeneratedEmail | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'generated-emails', slug })
      .depth(1);
    return response.object as GeneratedEmail;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch generated email');
  }
}