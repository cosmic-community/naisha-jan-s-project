export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface EmailTemplate extends CosmicObject {
  type: 'email-templates';
  metadata: {
    template_name?: string;
    subject_line?: string;
    email_body?: string;
    tone?: string | { key: string; value: string };
    use_case?: string | { key: string; value: string };
    description?: string;
  };
}

export interface Campaign extends CosmicObject {
  type: 'campaigns';
  metadata: {
    campaign_name?: string;
    goal?: string;
    target_audience?: string;
    industry?: string;
    status?: string | { key: string; value: string };
    default_template?: EmailTemplate;
  };
}

export interface GeneratedEmail extends CosmicObject {
  type: 'generated-emails';
  metadata: {
    recipient_name?: string;
    recipient_email?: string;
    recipient_company?: string;
    recipient_role?: string;
    generation_prompt?: string;
    subject_line?: string;
    email_body?: string;
    email_status?: string | { key: string; value: string };
    campaign?: Campaign;
    template_used?: EmailTemplate;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}