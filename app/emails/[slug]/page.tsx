// app/emails/[slug]/page.tsx
import { getGeneratedEmail } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function EmailDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const email = await getGeneratedEmail(slug)

  if (!email) notFound()

  const recipientName = getMetafieldValue(email.metadata?.recipient_name)
  const recipientEmail = getMetafieldValue(email.metadata?.recipient_email)
  const company = getMetafieldValue(email.metadata?.recipient_company)
  const role = getMetafieldValue(email.metadata?.recipient_role)
  const subject = getMetafieldValue(email.metadata?.subject_line)
  const body = getMetafieldValue(email.metadata?.email_body)
  const prompt = getMetafieldValue(email.metadata?.generation_prompt)
  const status = getMetafieldValue(email.metadata?.email_status)
  const campaign = email.metadata?.campaign
  const template = email.metadata?.template_used

  const statusColor = status.toLowerCase() === 'sent' ? 'bg-green-100 text-green-700' :
    status.toLowerCase() === 'draft' ? 'bg-gray-100 text-gray-700' :
    status.toLowerCase() === 'replied' ? 'bg-purple-100 text-purple-700' :
    'bg-blue-100 text-blue-700'

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/emails" className="text-brand-600 hover:text-brand-700 font-medium mb-6 inline-block">
        ← Back to emails
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{email.title}</h1>
          {status && (
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusColor}`}>
              {status}
            </span>
          )}
        </div>

        {/* Recipient Info */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Recipient</h3>
          <div className="space-y-2">
            {recipientName && (
              <div className="text-lg font-semibold text-gray-900">{recipientName}</div>
            )}
            {(role || company) && (
              <div className="text-gray-600">
                {role}{role && company && ' at '}{company}
              </div>
            )}
            {recipientEmail && (
              <div className="text-brand-600">{recipientEmail}</div>
            )}
          </div>
        </div>

        {/* Email Content */}
        {subject && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-500 mb-2">Subject</label>
            <div className="bg-white border border-gray-300 rounded-lg p-4 font-medium text-gray-900">
              {subject}
            </div>
          </div>
        )}

        {body && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-500 mb-2">Email Body</label>
            <div className="bg-white border border-gray-300 rounded-lg p-6 whitespace-pre-wrap text-gray-800 leading-relaxed">
              {body}
            </div>
          </div>
        )}

        {prompt && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-500 mb-2">Generation Prompt</label>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-gray-700 italic">
              {prompt}
            </div>
          </div>
        )}

        {/* Related */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-gray-200">
          {campaign && (
            <Link href={`/campaigns/${campaign.slug}`} className="block bg-brand-50 border border-brand-200 rounded-lg p-4 hover:bg-brand-100 transition-colors">
              <div className="text-xs font-medium text-brand-600 uppercase mb-1">Campaign</div>
              <div className="font-semibold text-brand-700">{campaign.title}</div>
            </Link>
          )}
          {template && (
            <Link href={`/templates/${template.slug}`} className="block bg-purple-50 border border-purple-200 rounded-lg p-4 hover:bg-purple-100 transition-colors">
              <div className="text-xs font-medium text-purple-600 uppercase mb-1">Template Used</div>
              <div className="font-semibold text-purple-700">{template.title}</div>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}