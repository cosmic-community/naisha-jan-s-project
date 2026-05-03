import Link from 'next/link'
import { EmailTemplate } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TemplateCard({ template }: { template: EmailTemplate }) {
  const tone = getMetafieldValue(template.metadata?.tone)
  const useCase = getMetafieldValue(template.metadata?.use_case)
  const description = getMetafieldValue(template.metadata?.description)
  const subject = getMetafieldValue(template.metadata?.subject_line)

  return (
    <Link href={`/templates/${template.slug}`} className="block group">
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-brand-500 hover:shadow-md transition-all h-full">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-brand-600">
            {template.title}
          </h3>
        </div>
        {subject && (
          <p className="text-sm text-gray-500 mb-3 italic">Subject: {subject}</p>
        )}
        {description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>
        )}
        <div className="flex flex-wrap gap-2 mt-4">
          {tone && (
            <span className="inline-block px-3 py-1 bg-brand-50 text-brand-700 text-xs font-medium rounded-full">
              {tone}
            </span>
          )}
          {useCase && (
            <span className="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">
              {useCase}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}