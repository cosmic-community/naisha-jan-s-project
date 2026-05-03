// app/templates/[slug]/page.tsx
import { getEmailTemplate } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const template = await getEmailTemplate(slug)

  if (!template) notFound()

  const subject = getMetafieldValue(template.metadata?.subject_line)
  const body = getMetafieldValue(template.metadata?.email_body)
  const tone = getMetafieldValue(template.metadata?.tone)
  const useCase = getMetafieldValue(template.metadata?.use_case)
  const description = getMetafieldValue(template.metadata?.description)

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/templates" className="text-brand-600 hover:text-brand-700 font-medium mb-6 inline-block">
        ← Back to templates
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{template.title}</h1>
          <div className="flex flex-wrap gap-2">
            {tone && (
              <span className="px-3 py-1 bg-brand-50 text-brand-700 text-sm font-medium rounded-full">
                {tone}
              </span>
            )}
            {useCase && (
              <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm font-medium rounded-full">
                {useCase}
              </span>
            )}
          </div>
        </div>

        {description && (
          <p className="text-gray-600 mb-8 text-lg">{description}</p>
        )}

        {subject && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-500 mb-2">Subject Line</label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-medium text-gray-900">
              {subject}
            </div>
          </div>
        )}

        {body && (
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Email Body</label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 whitespace-pre-wrap text-gray-800 leading-relaxed">
              {body}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}