import Link from 'next/link'
import { GeneratedEmail } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function EmailCard({ email }: { email: GeneratedEmail }) {
  const recipient = getMetafieldValue(email.metadata?.recipient_name)
  const company = getMetafieldValue(email.metadata?.recipient_company)
  const role = getMetafieldValue(email.metadata?.recipient_role)
  const subject = getMetafieldValue(email.metadata?.subject_line)
  const status = getMetafieldValue(email.metadata?.email_status)

  const statusColor = status.toLowerCase() === 'sent' ? 'bg-green-100 text-green-700' :
    status.toLowerCase() === 'draft' ? 'bg-gray-100 text-gray-700' :
    status.toLowerCase() === 'replied' ? 'bg-purple-100 text-purple-700' :
    'bg-blue-100 text-blue-700'

  return (
    <Link href={`/emails/${email.slug}`} className="block group">
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-brand-500 hover:shadow-md transition-all h-full">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-brand-600 line-clamp-1">
            {email.title}
          </h3>
          {status && (
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded shrink-0 ml-2 ${statusColor}`}>
              {status}
            </span>
          )}
        </div>
        {subject && (
          <p className="text-sm text-gray-700 font-medium mb-3 line-clamp-1">{subject}</p>
        )}
        <div className="space-y-1 text-sm border-t border-gray-100 pt-3">
          {recipient && (
            <div className="text-gray-700 font-medium">{recipient}</div>
          )}
          {(role || company) && (
            <div className="text-gray-500 text-xs">
              {role}{role && company && ' at '}{company}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}